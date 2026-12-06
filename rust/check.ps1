# Every check for the Rust library in one run: formatting, clippy, the tests and the file size limit
# (.claude/rules/architecture/rust/code-organization.md). Prints the failures, then one summary line.
# Run from anywhere: pwsh -NoProfile -File rust/check.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

# ── Constants ─────────────────────────────
$WarnOver = 1000
$FailOver = 1200

# ── State ─────────────────────────────────
$failed = @()
$warnings = @()

# ── Private helpers ───────────────────────
function Invoke-Step([string]$Name, [string[]]$CargoArgs) {
    $output = & cargo @CargoArgs 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Output "-- $Name failed --"
        $output | ForEach-Object { "$_" } | Write-Output
        $script:failed += $Name
    }
}

# ── Entry point ───────────────────────────
Invoke-Step "fmt" @("fmt", "--all", "--check")
Invoke-Step "clippy" @("clippy", "--workspace", "--all-targets", "--all-features", "--quiet", "--", "--deny", "warnings")
Invoke-Step "test" @("test", "--workspace", "--all-features", "--quiet")

Get-ChildItem -Recurse -Filter *.rs -File | Where-Object { $_.FullName -notmatch "[\\/]target[\\/]" } | ForEach-Object {
    $lines = (Get-Content -LiteralPath $_.FullName | Measure-Object -Line).Lines
    $path = Resolve-Path -Relative $_.FullName
    if ($lines -gt $FailOver) { $script:failed += "size: $path ($lines lines)" }
    elseif ($lines -gt $WarnOver) { $script:warnings += "$path ($lines lines)" }
}
if ($warnings) { Write-Output "Over $WarnOver lines (split at a clear seam): $($warnings -join ', ')" }

if ($failed) {
    Write-Output "check: FAILED: $($failed -join ', ')"
    exit 1
}
Write-Output "check: fmt, clippy, tests and sizes pass"
