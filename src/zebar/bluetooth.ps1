# Prints one line for each connected Bluetooth device: name|battery percentage (empty if unknown).
# No double quotes in this file: they do not survive being passed to PowerShell. ~ stands in for one.
# zpack.json must allow this text word for word: bluetooth.test.ts shows the pattern after a change.
[Console]::OutputEncoding = [Text.Encoding]::UTF8

# Windows' own device functions, because Get-PnpDevice takes many seconds.
Add-Type -Name Cm -Namespace Win -MemberDefinition ('
  [DllImport(~cfgmgr32.dll~, CharSet=CharSet.Unicode)]
  public static extern int CM_Locate_DevNodeW(out int node, string id, int flags);
  [DllImport(~cfgmgr32.dll~, CharSet=CharSet.Unicode)]
  public static extern int CM_Get_DevNode_PropertyW(int node, byte[] key, out int type, byte[] value, ref int size, int flags);
'.Replace('~', [char]34))

# The first byte of a device property, or nothing when the device does not have it.
function Read-Property($id, $set, $number) {
  $node = 0; $type = 0; $size = 1; $value = New-Object byte[] 1
  $key = [byte[]](([Guid]$set).ToByteArray() + [BitConverter]::GetBytes([int]$number))
  if ([Win.Cm]::CM_Locate_DevNodeW([ref]$node, $id, 0) -ne 0) { return }
  if ([Win.Cm]::CM_Get_DevNode_PropertyW($node, $key, [ref]$type, $value, [ref]$size, 0) -eq 0) { $value[0] }
}

$root = 'HKLM:\SYSTEM\CurrentControlSet\Enum\'
$battery = '104EA319-6EE2-4701-BD47-8DDBF425BBE5'

foreach ($bus in 'BTHENUM', 'BTHLE') {
  foreach ($device in Get-ChildItem ($root + $bus) -ErrorAction SilentlyContinue | Where-Object PSChildName -like 'DEV_*') {
    foreach ($instance in Get-ChildItem $device.PSPath) {
      $id = $bus + '\' + $device.PSChildName + '\' + $instance.PSChildName
      # Property 15 of this set says whether the device is connected.
      if (-not (Read-Property $id '83DA6326-97A6-4088-9453-A1923F573B29' 15)) { continue }
      $level = Read-Property $id $battery 2

      # Headsets report their battery on the hands-free service, which has the address in its name.
      if ($null -eq $level) {
        $address = $device.PSChildName.Substring(4)
        foreach ($service in Get-ChildItem ($root + 'BTHENUM') | Where-Object PSChildName -like '{0000111e*') {
          foreach ($port in Get-ChildItem $service.PSPath | Where-Object PSChildName -like ('*' + $address + '*')) {
            $level = Read-Property ('BTHENUM\' + $service.PSChildName + '\' + $port.PSChildName) $battery 2
          }
        }
      }

      (Get-ItemProperty $instance.PSPath).FriendlyName + '|' + $level
    }
  }
}
