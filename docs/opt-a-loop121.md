# 工具站优化复核：第 121 轮

- 开始前查看近期 `git log` 与第 118–120 轮记录，确认 CSV to JSON、JSON/YAML、Regex Tester 等近期修复已提交，本轮未重复处理。
- 抽查 JSON Formatter、URL Parser、JWT Decoder、Phone Number Parser、Base Converter、Text Deduplicator、Temperature Converter、Percentage Calculator、CSV/Excel 转换、XML/SQL Formatter、UUID/ULID/MAC/随机端口生成器、Timestamp Converter、JSON Diff、Password Strength、文本工具及 File Hash Checker。发现 JSON Formatter 的“Download”直接保存输入原文：无效 JSON 或不精确数字虽然会被 Format/Validate 拒绝，仍可绕过校验下载；有效但未格式化的输入也不是格式化后的输出。下载现在先执行相同的数字精度保护和 JSON 解析，再保存缩进后的 JSON；错误时显示校验错误、不触发下载。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树没有 TypeScript compiler，命令提示需安装 TypeScript；未安装或下载依赖。
- 源码修改仅限 `src/app/json-formatter/page.tsx`；未改共享注册/i18n 文件。未启动常驻服务、未部署、未 push。收尾前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
