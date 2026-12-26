# 工具站优化复核：第 150 轮

- 开始前查看近期 `git log` 与第 148–149 轮记录，确认本轮不重复已修复的 IBAN 非 ASCII 校验和 Docker/IPv6 复制反馈问题；继续检查 Regex Tester 及若干转换、数值工具边界。
- 修复 Regex Tester 对仅带 `y`（sticky）标志正则的匹配语义错误。JavaScript 的 sticky 标志只要求从 `lastIndex` 匹配，并不隐含全局迭代；原循环因同时排除 `g` 与 `y` 才停止，会反复推进 `lastIndex` 并返回多个匹配，而无 `g` 的正则按标准应只返回首个匹配。现在仅在 `g` 标志未启用时停止，保持 sticky 定位行为但不错误多次匹配。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树没有本地 TypeScript compiler；npx 提示 “This is not the tsc command you are looking for” 并退出 1。未安装或下载依赖，故 tsc 验证受环境限制。
- 仅改 `src/app/regex-tester/page.tsx` 与本文档；未改共享注册/i18n 文件，未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
