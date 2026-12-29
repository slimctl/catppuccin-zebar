# Prints the private memory in bytes of Zebar and everything it started (its browser processes).
$all = Get-CimInstance Win32_Process
$ids = @($all | Where-Object Name -eq 'zebar.exe' | ForEach-Object ProcessId)

# Adds children until none are left, leaving out this PowerShell itself.
do {
  $new = @($all | Where-Object {
    $ids -contains $_.ParentProcessId -and $ids -notcontains $_.ProcessId -and $_.ProcessId -ne $PID
  } | ForEach-Object ProcessId)
  $ids += $new
} while ($new)

($all | Where-Object { $ids -contains $_.ProcessId } | Measure-Object PrivatePageCount -Sum).Sum
