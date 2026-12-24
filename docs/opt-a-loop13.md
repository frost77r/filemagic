# 工具站优化复核：第 13 轮

- 先核对近期提交和第 10–12 轮记录：确认 JSON/YAML、Docker Compose/IPv4、PDF Rotate 等已完成修复，本轮未重复修改。
- 继续复核 PDF Split 和 PDF Remove Pages。两者的页码解析都曾使用 `parseInt` 并跳过异常片段/越界值：如输入 `2xyz,4-2` 或 `1,999`，可能部分执行而不提示指定项无效；范围拆分还可能接受多余连字符。现在要求每个逗号分段都严格匹配正整数页码或升序区间，并在格式错误、反向区间或越界时明确报错；不再静默忽略请求内容。
- 复查 PDF Split 文件选择交互，发现换选文件时旧页数仍短暂展示，且旧文件的异步读取可能覆盖新文件结果；现在选文件立即清空页数，并仅提交最新选择的读取结果。另对零页 PDF 在拆分处理时给出明确错误，避免 split-all 生成空 ZIP 或提取产生不清晰错误。
- 抽查 PDF Reorder 与 Email Normalizer，未确认新的可复现功能问题。
- `git diff --check` 通过。运行 `npx --no-install tsc --noEmit` 失败：当前工作树未安装 TypeScript compiler，npx 提示需要先安装 `typescript`；未安装或下载依赖。
- 本轮修改 PDF Split、PDF Remove Pages 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
