# Smoke test for POST/GET /api/contact against a running production server.
#
# Checks validation, honeypot handling, payload limits, the per-IP rate limit
# and cache headers. Uses only local temp files and PowerShell + curl.exe.
#
# Usage (from the project root, with `npm run start -- -p 3100` running):
#   npm.cmd run qa:api
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/contact-api-smoke.ps1 -Base http://localhost:3100

param(
  [string]$Base = "http://localhost:3100",
  [int]$TimeoutSeconds = 25
)

$ErrorActionPreference = "Stop"
$endpoint = "$($Base.TrimEnd('/'))/api/contact"
$dir = Join-Path ([System.IO.Path]::GetTempPath()) ("tvaram-contact-smoke-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Force -Path $dir | Out-Null

$script:passed = 0
$script:failed = 0

function Check([string]$Name, [bool]$Ok, [string]$Detail = "") {
  if ($Ok) {
    $script:passed++
    if ($Detail) { Write-Host "PASS $Name - $Detail" } else { Write-Host "PASS $Name" }
  } else {
    $script:failed++
    if ($Detail) { Write-Host "FAIL $Name - $Detail" } else { Write-Host "FAIL $Name" }
  }
}

function Write-Json([string]$Name, $Object) {
  $path = Join-Path $dir $Name
  [IO.File]::WriteAllText($path, ($Object | ConvertTo-Json -Depth 6), [Text.UTF8Encoding]::new($false))
  return $path
}

function Invoke-Api([string]$Label, [string]$Method, [string]$File, [string]$ClientIp) {
  $headerPath = Join-Path $dir "$Label.headers"
  $bodyPath = Join-Path $dir "$Label.body"
  $curlArgs = @(
    "-s", "-X", $Method, "-D", $headerPath, "-o", $bodyPath,
    "-w", "%{http_code}", "-H", "x-forwarded-for: $ClientIp",
    "--max-time", "$TimeoutSeconds"
  )
  if ($File) {
    $curlArgs += @("-H", "Content-Type: application/json", "--data-binary", "@$File")
  }
  $statusText = & curl.exe @curlArgs $endpoint
  if ($LASTEXITCODE -ne 0) {
    throw "curl.exe exited with $LASTEXITCODE while calling $endpoint ($Label). Is the production server running?"
  }
  $headers = if (Test-Path $headerPath) { Get-Content $headerPath -Raw } else { "" }
  $text = if (Test-Path $bodyPath) { Get-Content $bodyPath -Raw } else { "" }
  $cache = if ($headers -match "(?im)^cache-control:\s*(.+)$") { $Matches[1].Trim() } else { "(none)" }
  $json = $null
  try { $json = $text | ConvertFrom-Json } catch { }
  return [pscustomobject]@{
    Label = $Label
    Status = [int]$statusText
    Cache = $cache
    Headers = $headers
    Text = $text
    Json = $json
  }
}

function Has-Property($Object, [string]$Name) {
  return ($null -ne $Object) -and ($Object.PSObject.Properties.Name -contains $Name)
}

# Use a random RFC 1918 /8 prefix so repeated runs do not share rate-limit buckets.
$octet2 = Get-Random -Minimum 1 -Maximum 255
$octet3 = Get-Random -Minimum 1 -Maximum 255
$ipBase = "10.$octet2.$octet3"

$valid = @{
  name = "Asha Rao"
  email = "asha.rao@example.com"
  company = "Northwind Logistics"
  topic = "Product enquiry"
  product = "InboxValid"
  message = "We run transactional email for about forty thousand shipments a month and want to understand how InboxValid would fit alongside our current sending stack."
  website = ""
}

try {
  Write-Host "Contact API smoke test against $endpoint"

  # 1. Valid submission composes a mailto payload.
  $file = Write-Json "valid.json" $valid
  $res = Invoke-Api "valid" "POST" $file "$ipBase.10"
  $ok = ($res.Status -eq 200) -and ($res.Cache -eq "no-store") -and
    ($res.Json.ok -eq $true) -and ($res.Json.to -eq "hello@tvaram.com") -and
    ($res.Json.subject -like "Product enquiry*InboxValid*Asha Rao") -and
    ($res.Json.mailto -like "mailto:hello@tvaram.com?subject=*") -and
    ($res.Json.body -like "*Asha Rao*") -and ($res.Json.body -like "*asha.rao@example.com*")
  Check "Valid POST returns 200 with a composed mailto payload" $ok "status=$($res.Status) cache=$($res.Cache) to=$($res.Json.to)"

  # 2. Invalid fields return structured field errors.
  $invalid = @{
    name = "A"
    email = "not-an-email"
    company = ""
    topic = "Bogus topic"
    product = "Unknown product"
    message = "Too short"
    website = ""
  }
  $file = Write-Json "invalid.json" $invalid
  $res = Invoke-Api "invalid" "POST" $file "$ipBase.11"
  $fields = @()
  if (Has-Property $res.Json "fieldErrors") {
    $fields = @($res.Json.fieldErrors.PSObject.Properties | ForEach-Object { $_.Name })
  }
  $ok = ($res.Status -eq 400) -and ($res.Cache -eq "no-store") -and ($res.Json.ok -eq $false) -and
    (($fields -join ",") -eq "name,email,topic,product,message")
  Check "Invalid POST returns 400 with fieldErrors" $ok "status=$($res.Status) fields=$($fields -join ',')"

  # 3. Honeypot returns a generic error without field details.
  $honeypot = $valid.Clone()
  $honeypot.website = "https://spam.example"
  $file = Write-Json "honeypot.json" $honeypot
  $res = Invoke-Api "honeypot" "POST" $file "$ipBase.12"
  $ok = ($res.Status -eq 400) -and ($res.Cache -eq "no-store") -and ($res.Json.ok -eq $false) -and
    (-not (Has-Property $res.Json "fieldErrors")) -and ($res.Json.error -like "*hello@tvaram.com*")
  Check "Honeypot returns a generic 400 without field errors or composition" $ok "status=$($res.Status)"

  # 4. Malformed JSON is rejected.
  $file = Join-Path $dir "malformed.json"
  [IO.File]::WriteAllText($file, '{"name": "Asha", "email": ', [Text.UTF8Encoding]::new($false))
  $res = Invoke-Api "malformed" "POST" $file "$ipBase.13"
  $ok = ($res.Status -eq 400) -and ($res.Cache -eq "no-store") -and ($res.Json.ok -eq $false)
  Check "Malformed JSON returns 400" $ok "status=$($res.Status)"

  # 5. Bodies over 24,000 bytes are rejected.
  $big = $valid.Clone()
  $big.message = ("a" * 24500)
  $file = Write-Json "oversized.json" $big
  $res = Invoke-Api "oversized" "POST" $file "$ipBase.14"
  $ok = ($res.Status -eq 413) -and ($res.Cache -eq "no-store") -and ($res.Json.ok -eq $false)
  Check "Oversized body returns 413" $ok "status=$($res.Status) bytes=$((Get-Item $file).Length)"

  # 6. Rate limit: six requests pass, the seventh is blocked with Retry-After.
  $statuses = @()
  $retryAfter = ""
  $lastCache = ""
  for ($i = 1; $i -le 7; $i++) {
    $file = Write-Json "rate-$i.json" $valid
    $res = Invoke-Api "rate-$i" "POST" $file "$ipBase.15"
    $statuses += $res.Status
    $lastCache = $res.Cache
    if ($res.Status -eq 429) {
      if ($res.Headers -match "(?im)^retry-after:\s*(\d+)") { $retryAfter = $Matches[1].Trim() }
    }
  }
  $firstSix = @($statuses[0..5] | Where-Object { $_ -eq 200 }).Count
  $ok = ($firstSix -eq 6) -and ($statuses[6] -eq 429) -and ($lastCache -eq "no-store") -and
    ($retryAfter -match "^\d+$") -and ([int]$retryAfter -gt 0) -and ([int]$retryAfter -le 600)
  Check "Rate limit allows 6 then returns 429 with Retry-After" $ok "statuses=$($statuses -join ',') retry-after=$retryAfter"

  # 7. GET is not allowed.
  $res = Invoke-Api "get" "GET" $null "$ipBase.16"
  $allow = if ($res.Headers -match "(?im)^allow:\s*(.+)$") { $Matches[1].Trim() } else { "(none)" }
  $ok = ($res.Status -eq 405) -and ($res.Cache -eq "no-store") -and ($allow -eq "POST") -and ($res.Json.ok -eq $false)
  Check "GET returns 405 with Allow: POST" $ok "status=$($res.Status) allow=$allow"
}
finally {
  Remove-Item -LiteralPath $dir -Recurse -Force -ErrorAction SilentlyContinue
}

$total = $script:passed + $script:failed
Write-Host ""
Write-Host "Contact API smoke: $($script:passed)/$total checks passed"
if ($script:failed -gt 0) { exit 1 }
