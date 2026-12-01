# 读取 D:\erp-stat\secrets\gitee-token.txt 后推送到码云（令牌勿写入聊天）
$TokenFile = "D:\erp-stat\secrets\gitee-token.txt"
if (-not (Test-Path $TokenFile)) {
    Write-Error "未找到 $TokenFile。请在码云 设置->私人令牌 生成后，将令牌单行写入该文件。"
    exit 1
}
$lines = @(Get-Content $TokenFile -Encoding UTF8 | ForEach-Object { $_.Trim() } | Where-Object { $_ })
$token = $lines | Where-Object { $_ -match '^[a-f0-9]{32}$' } | Select-Object -First 1
if (-not $token) {
    $token = ($lines | Where-Object { $_ -notmatch '[\u4e00-\u9fff]' -and $_.Length -ge 16 } | Select-Object -Last 1)
}
if (-not $token) { Write-Error "令牌文件里没有可用的令牌行（应只有一行 32 位十六进制）"; exit 1 }
$remote = "https://prwo1470599340:$token@gitee.com/prwo1470599340/yingke-delay-query-demo.git"
Set-Location $PSScriptRoot
git remote remove gitee 2>$null
git remote add gitee $remote
$env:GIT_TERMINAL_PROMPT = "0"
git push -u gitee main
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
git remote set-url gitee "https://gitee.com/prwo1470599340/yingke-delay-query-demo.git"
Write-Host "推送成功。请到仓库 服务->Gitee Pages 启动站点。"
Write-Host "仓库: https://gitee.com/prwo1470599340/yingke-delay-query-demo"