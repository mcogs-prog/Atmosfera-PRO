$ErrorActionPreference = "Stop"
$src = Split-Path -Parent $MyInvocation.MyCommand.Path
$adminCmd = @"
`$src = "$src"
`$targets = @(
    "C:\Program Files\Adobe\Adobe Photoshop (Beta)\Plug-ins\Atmosfera_UXP",
    "C:\Program Files\Adobe\Adobe Photoshop 2024\Plug-ins\Atmosfera_UXP",
    "C:\Program Files\Adobe\Adobe Photoshop 2025\Plug-ins\Atmosfera_UXP",
    "C:\Program Files\Adobe\Adobe Photoshop 2027\Plug-ins\Atmosfera_UXP"
)
foreach (`$dst in `$targets) {
    if (Test-Path (Split-Path `$dst -Parent)) {
        if (Test-Path `$dst) { Remove-Item -Path `$dst -Recurse -Force }
        New-Item -ItemType Directory -Force -Path `$dst | Out-Null
        Copy-Item -Path "`$src\manifest.json","`$src\index.html","`$src\style.css","`$src\main.js","`$src\icon.png" -Destination `$dst -Force
        Write-Host "[OK] Zainstalowano Atmosfera PRO w: `$dst" -ForegroundColor Green
    }
}
Write-Host "`nGOTOWE! Zrestartuj Adobe Photoshop." -ForegroundColor Cyan
Read-Host "Nacisnij Enter, aby zamknac"
"@
$bytes = [System.Text.Encoding]::Unicode.GetBytes($adminCmd)
$encoded = [Convert]::ToBase64String($bytes)
Start-Process powershell -Verb RunAs -ArgumentList "-NoProfile -ExecutionPolicy Bypass -EncodedCommand $encoded"