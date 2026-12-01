# 在本机或内网服务器上提供静态演示（业务人员用浏览器访问，无需代理）
# 用法：powershell -ExecutionPolicy Bypass -File .\serve-demo.ps1
$Port = 8765
$Root = $PSScriptRoot
$py = "C:\Users\Administrator\AppData\Local\Programs\Python\Python312\python.exe"
if (-not (Test-Path $py)) { $py = "python" }

$ips = @(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike "127.*" -and $_.PrefixOrigin -ne "WellKnown" } | Select-Object -ExpandProperty IPAddress)
Write-Host "延期查询演示 · 静态服务"
Write-Host "目录: $Root"
Write-Host "端口: $Port"
Write-Host "本机: http://127.0.0.1:$Port/"
foreach ($ip in $ips) { Write-Host "局域网: http://${ip}:$Port/" }
Write-Host "按 Ctrl+C 停止。若其他电脑打不开，请在本机防火墙放行 TCP $Port。"
& $py -m http.server $Port --bind 0.0.0.0 --directory $Root