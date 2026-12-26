# 工具站优化复核：第 148 轮

- 开始前检查近期 `git log` 与第 146–147 轮记录，确认 Docker 外部网络映射与 IPv6 ULA 复制反馈竞态已修复；本轮转审 IBAN 校验器。
- 发现校验器在格式检查前直接调用 Unicode `toUpperCase()`，某些非 ASCII 字符会映射成 ASCII 字母（例如长 s `ſ` 变为 `S`），从而可能接受原本不符合 IBAN ASCII 格式的输入。现在先验证去空白后的输入只含 ASCII 字母与数字，再规范化大小写；非 ASCII 输入返回格式无效。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树没有本地 TypeScript compiler；npx 提示 “This is not the tsc command you are looking for” 并退出 1。未安装或下载依赖。
- 仅改 `src/app/iban-validator/page.tsx` 与本记录；未动共享注册/i18n 文件，未启动常驻服务、未部署、未 push。本轮结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
