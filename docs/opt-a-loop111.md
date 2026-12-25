# 工具站优化复核：第 111 轮

- 开始前查看近期 `git log`、第 110 轮及相关历史记录，确认上一轮只完成了多工具静态抽查与 PDF Split 页数上限，本轮未重复相关修复。
- 复核 QR Code Generator 的 Wi-Fi 模式时发现：此前只检查 SSID/密码是否为空，任意长度或字符的凭据仍会被编码成可下载二维码。例如 64 个 ASCII 字符的 WPA 密码及超过 32 UTF-8 字节的 SSID 不符合常见 Wi-Fi 凭据限制，扫描后无法按预期连接。现在在生成前校验 SSID 最大 32 UTF-8 字节、WPA/WPA2 密码为 8–63 个可打印 ASCII 字符或 64 位十六进制 PSK、WEP 密码为 5/13 个可打印 ASCII 字符或 10/26 位十六进制密钥；不合法时不生成二维码并显示明确错误。
- 继续抽查 IBAN Validator、Docker run to Compose、HTML Entity Converter、SVG Placeholder Generator、Markdown Preview、MIME Type Lookup、User-Agent Parser、IPv6 ULA Generator、HTTP Status Code Lookup、Math Expression Calculator、ASCII Art Generator、UUID Generator、Password Strength Analyzer、File Hash Checker 和 URL Slug Generator；未确认其它本轮新的可复现问题。
- 按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令提示 “This is not the tsc command you are looking for”；未安装或下载依赖。`git diff --check` 在提交前通过。
- 源码修改仅限 `src/app/qr-code-generator/page.tsx`，未改共享注册/i18n 文件；未启动常驻服务、未部署、未 push。按要求执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
