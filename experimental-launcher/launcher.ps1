param(
    [ValidateSet("menu", "dev", "storybook", "test", "test-storybook", "offline-app", "offline-storybook", "build-offline", "status")]
    [string]$Action = "menu",
    [switch]$NoBrowser,
    [int]$SelfTestSeconds = 0
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$LauncherDir = $PSScriptRoot
$RuntimeDir = Join-Path $LauncherDir ".runtime"
$PortableNodeDir = Join-Path $RuntimeDir "node"
$OfflineAppDir = Join-Path $LauncherDir "offline\app"
$OfflineStorybookDir = Join-Path $LauncherDir "offline\storybook"
$PinnedNodeVersion = "v22.16.0"

# Автоопределение корня проекта: либо рядом (если папку скопировали целиком), либо на уровень выше
if (Test-Path (Join-Path $LauncherDir "package.json")) {
    $ProjectRoot = $LauncherDir
} elseif (Test-Path (Join-Path (Split-Path $LauncherDir -Parent) "package.json")) {
    $ProjectRoot = Split-Path $LauncherDir -Parent
} else {
    $ProjectRoot = $null
}

function Write-Info([string]$Msg) { Write-Host "[INFO] $Msg" -ForegroundColor Cyan }
function Write-Ok([string]$Msg)   { Write-Host "[ OK ] $Msg" -ForegroundColor Green }
function Write-Warn([string]$Msg) { Write-Host "[WARN] $Msg" -ForegroundColor Yellow }
function Write-Err([string]$Msg)  { Write-Host "[ERR ] $Msg" -ForegroundColor Red }

function Get-NodeMajor([string]$NodeExe) {
    try {
        $ver = (& $NodeExe -v 2>$null).Trim()
        if ($ver -match '^v(\d+)\.') {
            return [int]$Matches[1]
        }
    } catch {}
    return 0
}

function Ensure-Node {
    # 1. Проверяем уже скачанный портативный Node.js в .runtime\node
    $localNode = Join-Path $PortableNodeDir "node.exe"
    if (Test-Path $localNode) {
        $major = Get-NodeMajor $localNode
        if ($major -ge 20) {
            $env:PATH = "$PortableNodeDir;$env:PATH"
            Write-Ok "Используется локальный портативный Node.js ($(& $localNode -v))"
            return $true
        }
    }

    # 2. Проверяем системный Node.js
    $sysNode = Get-Command node -ErrorAction SilentlyContinue
    if ($sysNode) {
        $major = Get-NodeMajor $sysNode.Source
        if ($major -ge 20) {
            Write-Ok "Используется системный Node.js ($(& $sysNode.Source -v))"
            return $true
        } else {
            Write-Warn "Найден устаревший Node.js ($(& $sysNode.Source -v)). Нужна версия 20+."
        }
    } else {
        Write-Warn "Node.js не найден на этом ПК."
    }

    # 3. Скачиваем портативный Node.js LTS без прав администратора
    $arch = if ($env:PROCESSOR_ARCHITECTURE -eq "ARM64") { "win-arm64" } else { "win-x64" }
    $zipName = "node-$PinnedNodeVersion-$arch.zip"
    $url = "https://nodejs.org/dist/$PinnedNodeVersion/$zipName"
    $zipPath = Join-Path $RuntimeDir $zipName

    Write-Info "Скачиваю портативный Node.js $PinnedNodeVersion ($arch) без установки и прав админа..."
    Write-Info "Источник: $url"
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        New-Item -ItemType Directory -Force -Path $RuntimeDir | Out-Null
        Invoke-WebRequest -Uri $url -OutFile $zipPath -UseBasicParsing

        Write-Info "Распаковываю Node.js..."
        $extractTmp = Join-Path $RuntimeDir "_extract"
        if (Test-Path $extractTmp) { Remove-Item -Recurse -Force $extractTmp }
        Expand-Archive -Path $zipPath -DestinationPath $extractTmp -Force

        $innerDir = Get-ChildItem -Path $extractTmp -Directory | Select-Object -First 1
        if (-not $innerDir) { throw "Не удалось найти распакованную папку Node.js." }

        if (Test-Path $PortableNodeDir) { Remove-Item -Recurse -Force $PortableNodeDir }
        Move-Item -Path $innerDir.FullName -Destination $PortableNodeDir
        Remove-Item -Recurse -Force $extractTmp
        Remove-Item -Force $zipPath -ErrorAction SilentlyContinue

        $env:PATH = "$PortableNodeDir;$env:PATH"
        Write-Ok "Портативный Node.js $(& (Join-Path $PortableNodeDir 'node.exe') -v) готов."
        return $true
    } catch {
        Write-Err "Не удалось скачать портативный Node.js: $($_.Exception.Message)"
        Write-Warn "Если на ПК нет интернета, используйте офлайн-режим (пункт 5 или 6 меню)."
        return $false
    }
}

function Test-DependenciesReady {
    if (-not $ProjectRoot) { return $false }
    $viteBin = Join-Path $ProjectRoot "node_modules\.bin\vite.cmd"
    $sbBin = Join-Path $ProjectRoot "node_modules\.bin\storybook.cmd"
    return ((Test-Path $viteBin) -and (Test-Path $sbBin))
}

function Ensure-Dependencies {
    if (-not $ProjectRoot) {
        Write-Err "Исходники проекта (package.json) не найдены."
        Write-Warn "Доступен только офлайн-показ из папки offline\."
        return $false
    }
    if (Test-DependenciesReady) {
        Write-Ok "Зависимости (node_modules) уже установлены."
        return $true
    }

    Write-Info "Устанавливаю зависимости проекта в '$ProjectRoot'..."
    Push-Location $ProjectRoot
    try {
        $lockFile = Join-Path $ProjectRoot "package-lock.json"
        if (Test-Path $lockFile) {
            Write-Info "Запускаю npm ci (точная установка по package-lock.json)..."
            & npm.cmd ci --no-audit --no-fund
            if ($LASTEXITCODE -ne 0) {
                Write-Warn "npm ci завершился с ошибкой, пробую npm install..."
                & npm.cmd install --no-audit --no-fund
            }
        } else {
            Write-Info "Запускаю npm install..."
            & npm.cmd install --no-audit --no-fund
        }

        if ($LASTEXITCODE -ne 0 -or -not (Test-DependenciesReady)) {
            Write-Err "Не удалось установить зависимости. Проверьте интернет или прокси."
            return $false
        }
        Write-Ok "Зависимости успешно установлены."
        return $true
    } finally {
        Pop-Location
    }
}

function Get-FreePort([int]$PreferredPort) {
    $candidates = @($PreferredPort, 0)
    foreach ($p in $candidates) {
        $listener = $null
        try {
            $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $p)
            $listener.Start()
            $actual = $listener.LocalEndpoint.Port
            $listener.Stop()
            return $actual
        } catch {
            if ($listener) { try { $listener.Stop() } catch {} }
        }
    }
    throw "Не удалось найти свободный порт."
}

function Get-MimeType([string]$FilePath) {
    $ext = [System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()
    switch ($ext) {
        ".html"  { "text/html; charset=utf-8" }
        ".js"    { "application/javascript; charset=utf-8" }
        ".mjs"   { "application/javascript; charset=utf-8" }
        ".css"   { "text/css; charset=utf-8" }
        ".json"  { "application/json; charset=utf-8" }
        ".svg"   { "image/svg+xml" }
        ".png"   { "image/png" }
        ".jpg"   { "image/jpeg" }
        ".jpeg"  { "image/jpeg" }
        ".gif"   { "image/gif" }
        ".webp"  { "image/webp" }
        ".ico"   { "image/x-icon" }
        ".woff"  { "font/woff" }
        ".woff2" { "font/woff2" }
        ".ttf"   { "font/ttf" }
        ".wasm"  { "application/wasm" }
        ".map"   { "application/json; charset=utf-8" }
        ".txt"   { "text/plain; charset=utf-8" }
        default  { "application/octet-stream" }
    }
}

function Start-OfflineServer([string]$RootDir, [int]$PreferredPort, [string]$Title) {
    if (-not (Test-Path (Join-Path $RootDir "index.html"))) {
        Write-Err "Офлайн-сборка не найдена в '$RootDir'."
        Write-Warn "Сначала выполните пункт [7] (Собрать офлайн-пакет) на рабочем ПК."
        return 1
    }

    $fullRoot = [System.IO.Path]::GetFullPath($RootDir)
    if (-not $fullRoot.EndsWith("\")) { $fullRoot += "\" }

    $port = Get-FreePort $PreferredPort
    $prefix = "http://127.0.0.1:$port/"
    $listener = [System.Net.HttpListener]::new()
    $listener.Prefixes.Add($prefix)
    $listener.Start()

    Write-Ok "$Title запущен БЕЗ Node.js и интернета!"
    Write-Host "Адрес: $prefix" -ForegroundColor Green
    if ($SelfTestSeconds -gt 0) {
        Write-Info "Режим самопроверки: сервер автоматически остановится через $SelfTestSeconds сек."
    } else {
        Write-Host "Для остановки закройте это окно или нажмите Ctrl+C." -ForegroundColor Gray
    }

    if (-not $NoBrowser) {
        Start-Process $prefix | Out-Null
    }

    $deadline = if ($SelfTestSeconds -gt 0) { (Get-Date).AddSeconds($SelfTestSeconds) } else { $null }

    try {
        $asyncResult = $listener.BeginGetContext($null, $null)
        while ($listener.IsListening) {
            if ($deadline -and (Get-Date) -ge $deadline) {
                break
            }
            if (-not $asyncResult.AsyncWaitHandle.WaitOne(200)) {
                continue
            }
            $ctx = $listener.EndGetContext($asyncResult)
            $asyncResult = $listener.BeginGetContext($null, $null)

            try {
                $reqPath = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
                if ($reqPath -eq "/" -or [string]::IsNullOrWhiteSpace($reqPath)) {
                    $reqPath = "/index.html"
                }
                $rel = $reqPath.TrimStart("/").Replace("/", "\")
                $targetPath = [System.IO.Path]::GetFullPath((Join-Path $fullRoot $rel))

                if (-not $targetPath.StartsWith($fullRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
                    $ctx.Response.StatusCode = 403
                    $ctx.Response.Close()
                    continue
                }

                if (-not (Test-Path $targetPath -PathType Leaf)) {
                    # Fallback на index.html только для маршрутов без расширения
                    if ([string]::IsNullOrEmpty([System.IO.Path]::GetExtension($targetPath))) {
                        $targetPath = Join-Path $fullRoot "index.html"
                    }
                }

                if (Test-Path $targetPath -PathType Leaf) {
                    $bytes = [System.IO.File]::ReadAllBytes($targetPath)
                    $ctx.Response.ContentType = Get-MimeType $targetPath
                    $ctx.Response.ContentLength64 = $bytes.Length
                    $ctx.Response.StatusCode = 200
                    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
                } else {
                    $ctx.Response.StatusCode = 404
                }
            } catch {
                try { $ctx.Response.StatusCode = 500 } catch {}
            } finally {
                try { $ctx.Response.OutputStream.Close() } catch {}
            }
        }
    } finally {
        if ($listener.IsListening) { $listener.Stop() }
        $listener.Close()
    }
    return 0
}

function Start-BrowserOpener([string]$Url) {
    if ($NoBrowser) { return }
    Start-Job -ScriptBlock {
        param($TargetUrl)
        $uri = [System.Uri]$TargetUrl
        for ($i = 0; $i -lt 90; $i++) {
            try {
                $client = [System.Net.Sockets.TcpClient]::new()
                $client.Connect($uri.Host, $uri.Port)
                $client.Close()
                Start-Process $TargetUrl | Out-Null
                return
            } catch {
                Start-Sleep -Milliseconds 500
            }
        }
    } -ArgumentList $Url | Out-Null
}

function Run-Dev {
    if (-not (Ensure-Node)) { return 1 }
    if (-not (Ensure-Dependencies)) { return 1 }
    $port = Get-FreePort 5173
    $url = "http://127.0.0.1:$port/"
    Write-Info "Запускаю демо-приложение на $url (браузер откроется сам)..."
    Start-BrowserOpener $url
    Push-Location $ProjectRoot
    try {
        & npx.cmd vite --host 127.0.0.1 --port $port --strictPort
        return $LASTEXITCODE
    } finally {
        Pop-Location
    }
}

function Run-Storybook {
    if (-not (Ensure-Node)) { return 1 }
    if (-not (Ensure-Dependencies)) { return 1 }
    $port = Get-FreePort 6006
    $url = "http://127.0.0.1:$port/"
    Write-Info "Запускаю Storybook на $url (браузер откроется сам)..."
    Start-BrowserOpener $url
    Push-Location $ProjectRoot
    try {
        & npx.cmd storybook dev -p $port --no-open
        return $LASTEXITCODE
    } finally {
        Pop-Location
    }
}

function Run-UnitTests {
    if (-not (Ensure-Node)) { return 1 }
    if (-not (Ensure-Dependencies)) { return 1 }
    Push-Location $ProjectRoot
    try {
        & npm.cmd test
        return $LASTEXITCODE
    } finally {
        Pop-Location
    }
}

function Run-StorybookTests {
    if (-not (Ensure-Node)) { return 1 }
    if (-not (Ensure-Dependencies)) { return 1 }
    Push-Location $ProjectRoot
    try {
        Write-Info "Проверяю наличие Chromium для Playwright..."
        $pwCache = Join-Path $env:LOCALAPPDATA "ms-playwright"
        if (-not (Test-Path $pwCache) -or -not (Get-ChildItem $pwCache -Directory -Filter "chromium*" -ErrorAction SilentlyContinue)) {
            Write-Info "Скачиваю Chromium для Playwright (первый запуск)..."
            & npx.cmd playwright install chromium
            if ($LASTEXITCODE -ne 0) {
                Write-Err "Не удалось скачать Chromium."
                return 1
            }
        }
        & npm.cmd run test:storybook
        return $LASTEXITCODE
    } finally {
        Pop-Location
    }
}

function Build-Offline {
    if (-not (Ensure-Node)) { return 1 }
    if (-not (Ensure-Dependencies)) { return 1 }
    Push-Location $ProjectRoot
    try {
        Write-Info "Собираю продакшн-версию приложения (npm run build)..."
        & npm.cmd run build
        if ($LASTEXITCODE -ne 0) { return 1 }

        Write-Info "Собираю статический Storybook (npm run build-storybook)..."
        & npm.cmd run build-storybook
        if ($LASTEXITCODE -ne 0) { return 1 }

        if (Test-Path $OfflineAppDir) { Remove-Item -Recurse -Force $OfflineAppDir }
        if (Test-Path $OfflineStorybookDir) { Remove-Item -Recurse -Force $OfflineStorybookDir }
        New-Item -ItemType Directory -Force -Path $OfflineAppDir | Out-Null
        New-Item -ItemType Directory -Force -Path $OfflineStorybookDir | Out-Null

        Copy-Item -Recurse -Force (Join-Path $ProjectRoot "dist\*") $OfflineAppDir
        Copy-Item -Recurse -Force (Join-Path $ProjectRoot "storybook-static\*") $OfflineStorybookDir

        Write-Ok "Офлайн-пакет обновлён в '$LauncherDir\offline'."
        return 0
    } finally {
        Pop-Location
    }
}

function Show-Status {
    Write-Host "=== Диагностика экспериментального лаунчера ===" -ForegroundColor White
    Write-Host "Папка лаунчера: $LauncherDir"
    Write-Host "Корень проекта: $(if ($ProjectRoot) { $ProjectRoot } else { 'НЕ НАЙДЕН (только офлайн-режим)' })"

    $localNode = Join-Path $PortableNodeDir "node.exe"
    $sysNode = Get-Command node -ErrorAction SilentlyContinue
    Write-Host "Системный Node: $(if ($sysNode) { (& $sysNode.Source -v) + ' (' + $sysNode.Source + ')' } else { 'нет' })"
    Write-Host "Портативный Node: $(if (Test-Path $localNode) { (& $localNode -v) } else { 'не скачан (скачается автоматически при нехватке системного)' })"
    Write-Host "node_modules: $(if (Test-DependenciesReady) { 'готов' } else { 'отсутствует / неполный' })"
    Write-Host "Офлайн App (dist): $(if (Test-Path (Join-Path $OfflineAppDir 'index.html')) { 'готов' } else { 'нет' })"
    Write-Host "Офлайн Storybook: $(if (Test-Path (Join-Path $OfflineStorybookDir 'index.html')) { 'готов' } else { 'нет' })"
    return 0
}

function Show-Menu {
    while ($true) {
        Clear-Host
        Write-Host "=====================================================" -ForegroundColor Cyan
        Write-Host "  Запуск курсового проекта (экспериментальная папка) " -ForegroundColor White
        Write-Host "=====================================================" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "  [1] Запустить демо-приложение (dev + автоустановка)"
        Write-Host "  [2] Запустить Storybook (dev + автоустановка)"
        Write-Host "  [3] Запустить юнит-тесты (npm test)"
        Write-Host "  [4] Запустить тесты Storybook (Chromium)"
        Write-Host "  ---------------------------------------------------"
        Write-Host "  [5] ОФЛАЙН-показ: Демо-приложение (без Node и сети)"
        Write-Host "  [6] ОФЛАЙН-показ: Storybook (без Node и сети)"
        Write-Host "  ---------------------------------------------------"
        Write-Host "  [7] Пересобрать офлайн-пакет (offline\)"
        Write-Host "  [8] Диагностика окружения"
        Write-Host "  [0] Выход"
        Write-Host ""
        $choice = Read-Host "Выберите пункт"
        $code = 0
        switch ($choice.Trim()) {
            "1" { $code = Run-Dev }
            "2" { $code = Run-Storybook }
            "3" { $code = Run-UnitTests; Write-Host ""; Read-Host "Нажмите Enter для возврата в меню" | Out-Null }
            "4" { $code = Run-StorybookTests; Write-Host ""; Read-Host "Нажмите Enter для возврата в меню" | Out-Null }
            "5" { $code = Start-OfflineServer $OfflineAppDir 5173 "Офлайн-приложение" }
            "6" { $code = Start-OfflineServer $OfflineStorybookDir 6006 "Офлайн Storybook" }
            "7" { $code = Build-Offline; Write-Host ""; Read-Host "Нажмите Enter для возврата в меню" | Out-Null }
            "8" { $code = Show-Status; Write-Host ""; Read-Host "Нажмите Enter для возврата в меню" | Out-Null }
            "0" { return 0 }
            default { Write-Warn "Неизвестный пункт."; Start-Sleep -Seconds 1 }
        }
        if ($code -ne 0) {
            Write-Err "Операция завершилась с кодом $code."
            Read-Host "Нажмите Enter для возврата в меню" | Out-Null
        }
    }
}

$exitCode = switch ($Action) {
    "menu"              { Show-Menu }
    "dev"               { Run-Dev }
    "storybook"         { Run-Storybook }
    "test"              { Run-UnitTests }
    "test-storybook"    { Run-StorybookTests }
    "offline-app"       { Start-OfflineServer $OfflineAppDir 5173 "Офлайн-приложение" }
    "offline-storybook" { Start-OfflineServer $OfflineStorybookDir 6006 "Офлайн Storybook" }
    "build-offline"     { Build-Offline }
    "status"            { Show-Status }
}

exit $exitCode
