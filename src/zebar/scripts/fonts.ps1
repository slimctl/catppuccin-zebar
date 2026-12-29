# Prints the installed font families, one per line.
Add-Type -AssemblyName PresentationCore
[Windows.Media.Fonts]::SystemFontFamilies.Source
