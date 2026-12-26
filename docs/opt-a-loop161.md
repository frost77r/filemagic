# 工具站优化复核：第 161 轮

- 查看近期 `git log` 和第 159–160 轮记录，确认上一轮已限制 CSV to JSON 的输入规模；本轮改审 List Converter，不重复已完成事项。
- 修复自定义分隔符校验遗漏 Unicode 行/段分隔符的问题。原校验只拒绝 CR/LF；U+2028、U+2029 也属于换行分隔符，却会被当成合法分隔符，从而违背“非换行字符”的输入约束。现在将其与 CR/LF 一并拒绝，其他单 Unicode 字符分隔符行为不变。
- `git diff --check` 通过。按要求执行 `npx --no-install tsc --noEmit`，但环境缺少可用的 TypeScript compiler，命令提示此 shim 不是 tsc 并退出 1；未安装或下载依赖。
- 仅修改 `src/app/list-converter/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
