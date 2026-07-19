$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$projectRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$outputRoot = [IO.Path]::GetFullPath((Join-Path $projectRoot 'outputs'))
$stageRoot = [IO.Path]::GetFullPath((Join-Path $projectRoot ('work\archive-stage-' + [guid]::NewGuid().ToString('N'))))

New-Item -ItemType Directory -Path $outputRoot -Force | Out-Null
New-Item -ItemType Directory -Path $stageRoot -Force | Out-Null

$excludedDirectories = @('.git', 'node_modules', 'work')
$excludedFiles = @('.env', '.env.local')

function Copy-SanitizedTree {
  param([string]$Source, [string]$Destination)
  New-Item -ItemType Directory -Path $Destination -Force | Out-Null
  foreach ($item in Get-ChildItem -LiteralPath $Source -Force) {
    if ($item.PSIsContainer) {
      if ($excludedDirectories -contains $item.Name) { continue }
      Copy-SanitizedTree -Source $item.FullName -Destination (Join-Path $Destination $item.Name)
      continue
    }
    if ($excludedFiles -contains $item.Name -or $item.Extension -eq '.log' -or $item.Extension -eq '.zip') { continue }
    Copy-Item -LiteralPath $item.FullName -Destination (Join-Path $Destination $item.Name)
  }
}

function Assert-SanitizedTree {
  param([string]$Directory)
  $retiredName = ('TRUTH' + 'MODE')
  $secretPrefix = ('s' + 'k')
  $personalPath = ('C:' + '\\' + 'Users' + '\\' + 'Oliv.r')
  $textExtensions = @('.js', '.json', '.html', '.css', '.md', '.txt', '.svg', '.yml', '.yaml', '.example', '.ps1', '.py')
  foreach ($item in Get-ChildItem -LiteralPath $Directory -Recurse -Force) {
    if ($item.Name -in @('.git', 'node_modules', '.env.local', '.env')) { throw "Forbidden archive entry: $($item.FullName)" }
    if ($item.PSIsContainer) { continue }
    if ($textExtensions -notcontains $item.Extension.ToLowerInvariant() -and $item.Name -notin @('LICENSE', '.gitignore')) { continue }
    $value = Get-Content -LiteralPath $item.FullName -Raw
    if ($value -match [regex]::Escape($retiredName)) { throw "Retired name found in staged file: $($item.FullName)" }
    if ($value -match $personalPath) { throw "Personal absolute path found in staged file: $($item.FullName)" }
    if ($value -match ($secretPrefix + '-[A-Za-z0-9_-]{20,}')) { throw "Suspected secret found in staged file: $($item.FullName)" }
  }
}

function New-CleanZip {
  param([string]$Stage, [string]$ArchiveName)
  Assert-SanitizedTree -Directory $Stage
  $archivePath = [IO.Path]::GetFullPath((Join-Path $outputRoot $ArchiveName))
  if (-not $archivePath.StartsWith($outputRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
    throw "Refusing to write outside outputs: $archivePath"
  }
  if (Test-Path -LiteralPath $archivePath) { Remove-Item -LiteralPath $archivePath -Force }
  [IO.Compression.ZipFile]::CreateFromDirectory($Stage, $archivePath, [IO.Compression.CompressionLevel]::Optimal, $false)
  return $archivePath
}

$nodeExecutable = if ($env:EVIDENCE_GATE_NODE_PATH) { $env:EVIDENCE_GATE_NODE_PATH } else { (Get-Command node -ErrorAction Stop).Source }
& $nodeExecutable (Join-Path $projectRoot 'scripts\build.js')
if ($LASTEXITCODE -ne 0) { throw 'Production build failed; archives were not created.' }

$sourceStage = Join-Path $stageRoot 'source'
New-Item -ItemType Directory -Path $sourceStage -Force | Out-Null
foreach ($item in Get-ChildItem -LiteralPath $projectRoot -Force) {
  if ($item.Name -in @('.git', 'node_modules', 'work', 'dist', 'outputs', 'submission', '.env', '.env.local')) { continue }
  if ($item.Extension -in @('.log', '.zip')) { continue }
  if ($item.PSIsContainer) { Copy-SanitizedTree -Source $item.FullName -Destination (Join-Path $sourceStage $item.Name) }
  else { Copy-Item -LiteralPath $item.FullName -Destination (Join-Path $sourceStage $item.Name) }
}

$productionStage = Join-Path $stageRoot 'production'
Copy-SanitizedTree -Source (Join-Path $projectRoot 'dist') -Destination $productionStage

$submissionStage = Join-Path $stageRoot 'submission-materials'
Copy-SanitizedTree -Source (Join-Path $projectRoot 'submission') -Destination $submissionStage

$handoffStage = Join-Path $stageRoot 'complete-handoff'
Copy-SanitizedTree -Source $sourceStage -Destination $handoffStage
Copy-SanitizedTree -Source (Join-Path $projectRoot 'dist') -Destination (Join-Path $handoffStage 'dist')
Copy-SanitizedTree -Source (Join-Path $projectRoot 'submission') -Destination (Join-Path $handoffStage 'submission')
if (Test-Path -LiteralPath (Join-Path $outputRoot 'docs')) {
  Copy-SanitizedTree -Source (Join-Path $outputRoot 'docs') -Destination (Join-Path $handoffStage 'strategy-docs')
}

$archives = @(
  New-CleanZip -Stage $sourceStage -ArchiveName 'Evidence-Gate-source.zip'
  New-CleanZip -Stage $productionStage -ArchiveName 'Evidence-Gate-production.zip'
  New-CleanZip -Stage $submissionStage -ArchiveName 'Evidence-Gate-submission-materials.zip'
  New-CleanZip -Stage $handoffStage -ArchiveName 'Evidence-Gate-complete-handoff.zip'
  New-CleanZip -Stage $sourceStage -ArchiveName 'Evidence-Gate-evidence-free-source-backup.zip'
  New-CleanZip -Stage $productionStage -ArchiveName 'Evidence-Gate-deployable-production-backup.zip'
)

$hashPath = Join-Path $outputRoot 'ARCHIVE_SHA256SUMS.txt'
if (Test-Path -LiteralPath $hashPath) { Remove-Item -LiteralPath $hashPath -Force }
$hashLines = foreach ($archive in $archives) {
  $hash = (Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant()
  "$hash  $([IO.Path]::GetFileName($archive))"
}
Set-Content -LiteralPath $hashPath -Value $hashLines -Encoding utf8

Write-Output "Created six sanitized archives and backups."
Write-Output "Staging retained under ignored work directory: $([IO.Path]::GetFileName($stageRoot))"
Get-Content -LiteralPath $hashPath
