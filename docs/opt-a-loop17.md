# 工具站优化复核：第 17 轮

- 先查看最近提交及第 13–16 轮记录，确认 PDF 页码校验、Base Converter 前缀、Regex Tester 匹配和 Image Converter 对象 URL 回收已完成；本轮未重复修改。
- 复核 TOML to JSON 时发现，内联表解析复用了允许尾逗号的数组解析逻辑。输入 `value = { key = 1, }` 会被接受，但 TOML 1.0 内联表不允许尾逗号，转换器因此可能把无效 TOML 报成有效并生成 JSON。现单独拒绝内联表尾逗号，同时保留数组尾逗号行为。
- 抽查 JSON to TOML/XML、CSV/JSON、YAML Viewer、SQL Formatter、IPv4 子网、Basic Auth、HTTP Status 和 URL Parser；未确认其它本轮可复现的新问题。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树未安装 TypeScript compiler，命令失败并提示需先安装 `typescript`；未安装或下载依赖。
- 本轮仅修改 `src/app/toml-to-json/codec.ts` 和本文档；不改共享注册/i18n 文件，不 push、部署或启动常驻服务。结束前按要求 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
