# PowerCore Brazil - 部署脚本
# 使用方法：在终端中运行 .\deploy-github.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "PowerCore Brazil 部署脚本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# 检查 Git 是否可用
Write-Host "`n[1/4] 检查 Git 环境..." -ForegroundColor Yellow
try {
    git --version | Out-Null
    Write-Host "✅ Git 已安装" -ForegroundColor Green
} catch {
    Write-Host "❌ Git 未安装，请先安装 Git" -ForegroundColor Red
    exit 1
}

# 检查 GitHub 仓库配置
Write-Host "`n[2/4] 配置远程仓库..." -ForegroundColor Yellow
$remoteUrl = "https://github.com/Cangqishu/powercore-brazil.git"

# 删除旧的远程配置
try {
    git remote remove origin 2>$null
    Write-Host "✅ 已清理旧的远程配置" -ForegroundColor Green
} catch {}

# 添加新的远程配置
try {
    git remote add origin $remoteUrl
    Write-Host "✅ 远程仓库已配置: $remoteUrl" -ForegroundColor Green
} catch {
    Write-Host "❌ 配置远程仓库失败: $_" -ForegroundColor Red
    exit 1
}

# 检查是否有未提交的更改
Write-Host "`n[3/4] 检查并提交代码..." -ForegroundColor Yellow
$status = git status --porcelain
if ($status) {
    Write-Host "发现未提交的更改，正在提交..." -ForegroundColor Yellow
    git add .
    git commit -m "feat: 更新巴西市场外贸独立站"
    Write-Host "✅ 代码已提交" -ForegroundColor Green
} else {
    Write-Host "✅ 没有未提交的更改" -ForegroundColor Green
}

# 推送代码
Write-Host "`n[4/4] 推送代码到 GitHub..." -ForegroundColor Yellow
try {
    git push -u origin master
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "✅ 代码推送成功！" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "下一步：部署到 Cloudflare Pages" -ForegroundColor Cyan
    Write-Host "1. 打开 https://dash.cloudflare.com/" -ForegroundColor White
    Write-Host "2. 点击 Pages → Create project → Connect to Git" -ForegroundColor White
    Write-Host "3. 选择 Cangqishu/powercore-brazil" -ForegroundColor White
    Write-Host "4. 配置构建命令: npm run build" -ForegroundColor White
    Write-Host "5. 配置输出目录: dist" -ForegroundColor White
    Write-Host "6. 点击 Deploy" -ForegroundColor White
    Write-Host ""
    Write-Host "部署完成后，你的网站地址将是:" -ForegroundColor Cyan
    Write-Host "https://powercore-brazil.pages.dev" -ForegroundColor Green
} catch {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "❌ 推送失败，错误信息: $_" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "可能的解决方案:" -ForegroundColor Yellow
    Write-Host "1. 确保 VPN 已连接" -ForegroundColor White
    Write-Host "2. 检查网络连接是否正常" -ForegroundColor White
    Write-Host "3. 尝试使用 SSH 协议: git@github.com:Cangqishu/powercore-brazil.git" -ForegroundColor White
    Write-Host "4. 在浏览器中手动创建仓库并推送" -ForegroundColor White
}
