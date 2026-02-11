# Run this script as Administrator to prefer the new Node installer over nvm4w.
# Right-click PowerShell -> Run as administrator, then:
#   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
#   & "C:\Users\chain\Desktop\Projects\vibecheck\set-node-path.ps1"

$machinePath = [Environment]::GetEnvironmentVariable("Path", "Machine")
$entries = $machinePath -split ';' | Where-Object { $_.Trim() -ne '' }

$nodeJs = "C:\Program Files\nodejs"
$nvm4w = "C:\nvm4w\nodejs"
$rest = $entries | Where-Object {
    $e = $_.TrimEnd('\')
    $e -ne "C:\Program Files\nodejs" -and $e -ne "C:\nvm4w\nodejs"
}

# Order: Program Files nodejs first, then nvm4w, then everything else
$newEntries = @($nodeJs, $nvm4w) + $rest
$newMachinePath = $newEntries -join ';'
[Environment]::SetEnvironmentVariable("Path", $newMachinePath, "Machine")

Write-Host "PATH updated: Node installer (Program Files) is now before nvm4w."
Write-Host "Close and reopen all terminals (and Cursor) for the change to take effect."
Write-Host "Then run: node --version"
