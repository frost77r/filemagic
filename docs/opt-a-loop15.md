# 工具站优化复核：第 15 轮

- 先检查近期提交及第 13、14 轮记录，确认 PDF 页码范围和 Base Converter 前缀校验已修复；本轮未重复处理。
- 复核正则测试器时发现：未启用 `g`/`y` 的正则只应返回首个匹配，但旧循环每次 `exec` 都从头开始，遇到任何可匹配文本便重复同一结果直到显示上限。现对非全局、非粘性正则在首个匹配后停止；全局/粘性及零长度匹配仍按 `RegExp.exec` 的迭代规则继续。
- 本轮另抽查 QR 码、颜色转换、HTML 实体、URL 编码、JSON 压缩/YAML、CSV/JSON 转换、温度/百分比/ETA、chmod、表达式计算、秒表、键盘码、密码分析、UUID/ULID/MAC、IPv4/IPv6 ULA、IBAN 等页面；未确认其它可复现的新问题。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但此工作树未安装 TypeScript compiler，命令失败并提示需要先安装 `typescript`；未安装或下载依赖。
- 本轮只修改 `src/app/regex-tester/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
