# Commits the prepared WordPress.org SVN working copy. The OWNER runs this;
# it reads the SVN password from C:\projects\wporg-svn\.env (SVN_PASS= or SNV_PASS=)
# so it never has to be typed. svn then caches the credentials in Windows, after
# which the .env can be deleted.
#
#   powershell -ExecutionPolicy Bypass -File wp-plugin\svn-commit.ps1

$ErrorActionPreference = "Stop"
$Work = "C:\projects\wporg-svn\belgradebest-countdown-for-expo-2027-belgrade"
$Env  = "C:\projects\wporg-svn\.env"

$line = Get-Content $Env | Where-Object { $_ -match '^\s*(SVN_PASS|SNV_PASS)\s*=' } | Select-Object -First 1
if (-not $line) { throw "No SVN_PASS= line in $Env" }
$pass = ($line -split '=', 2)[1].Trim().Trim('"').Trim("'")

Write-Host "Changes to commit:" -ForegroundColor Cyan
svn status $Work
& svn commit $Work -m "Release 1.0.0" --username litocreative --password $pass --non-interactive
if ($LASTEXITCODE -ne 0) { throw "svn commit failed" }
Write-Host "`nDone. svn has saved the credentials; you can delete $Env now." -ForegroundColor Green
