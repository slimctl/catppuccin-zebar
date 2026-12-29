# The three apps that use the most memory, as `name|bytes`. See utils/memory.ts.
# An app can run as several processes, so they are added up. Memory Compression and svchost are
# Windows itself.
Get-Process |
  Where-Object ProcessName -notin 'Memory Compression', 'svchost' |
  Group-Object ProcessName |
  ForEach-Object {
    [pscustomobject]@{ Name = $_.Name; Bytes = ($_.Group | Measure-Object WorkingSet64 -Sum).Sum }
  } |
  Sort-Object Bytes -Descending |
  Select-Object -First 3 |
  ForEach-Object { $_.Name + '|' + $_.Bytes }
