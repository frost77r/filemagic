# 工具站优化复核：第 13 轮

- 先核对近期提交和第 10–12 轮记录：确认 JSON/YAML、Docker Compose/IPv4、PDF Rotate 等已完成修复，本轮未重复修改。
- 继续复核 PDF Split 和 PDF Remove Pages。两者的页码解析都曾使用 `parseInt` 并跳过异常片段/越界值：如输入 `2xyz,4-2` 或 `1,999`，可能部分执行而不提示指定项无效；范围拆分还可能接受多余连字符。现在要求每个逗号分段都严格匹配正整数页码或升序区间，并在格式错误、反向区间或越界时明确报错；不再静默忽略请求内容。
- 抽查 PDF Reorder 与 Email Normalizer，未确认新的可复现功能问题。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树没有安装 TypeScript compiler，命令失败并提示需要先安装 `typescript`；未安装或下载依赖。
- 本轮只修改 `src/app/pdf-split/page.tsx`、`src/app/pdf-remove-pages/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
