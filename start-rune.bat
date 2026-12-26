@echo off
rem Brings the web looks over to the Rune crates and opens the Rune Design Lab. With watchexec installed, a change to
rem the web CSS or the Rune code syncs, rebuilds and reopens it.
cd /d "%~dp0"
if not exist web\node_modules call pnpm --dir web install
cd rune
where watchexec >nul 2>nul
if errorlevel 1 (
  call node ..\scripts\sync-rune.ts || exit /b 1
  cargo run --release -p iro-lab
) else (
  watchexec --restart --watch ..\web\src --watch style\src --watch ui\src --watch lab\src --exts rs,wgsl,css,ts ^
    --ignore "**/generated/**" --ignore "**/ui/src/icons.rs" -- "node ../scripts/sync-rune.ts && cargo run --release -p iro-lab"
)
