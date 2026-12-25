# 工具站优化复核：第 114 轮

- 开始前查看近期 `git log` 与第 110–113 轮记录，确认 PDF Split 页数限制、QR Code Generator Wi-Fi 凭据校验、Images to PDF 无 MIME 格式识别均已处理；本轮没有重复这些修复。
- 复核 Email Normalizer 的空白处理时发现：启用“去除首尾空白”时，行首/行尾的制表符等控制空白仍在 trim 之前被控制字符校验拒绝，导致选项无法处理本应可修整的地址（例如 `\tAlice@example.com `）。现先按选项处理首尾空白，再检查剩余控制字符；关闭 trim 时仍会拒绝控制字符。
- 其余抽查 HTTP Status Code Lookup、XML Formatter、IPv4 Converter、Temperature Converter、UUID Generator、JSON Compressor、List Converter、Word Counter、Password Strength、YAML Viewer、Stopwatch、IBAN Validator、User-Agent Parser 和 Text to Unicode；未确认其它本轮新的可复现问题。共享注册/i18n 文件未改。
- 按要求运行 `npx --no-install tsc --noEmit`；当前工作树没有 TypeScript compiler，命令提示 “This is not the tsc command you are looking for”，未安装或下载依赖。`git diff --check` 通过。
- 源码修改仅限 `src/app/email-normalizer/page.tsx`，未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
