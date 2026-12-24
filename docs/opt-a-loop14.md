# 工具站优化复核：第 14 轮

- 先核对近期提交及第 13 轮记录：PDF Split/Remove Pages 的页码解析现已严格校验，本轮未重复处理；继续检查尚未覆盖或值得复查的工具页面。
- 复核 Base Converter 时发现它无条件剥掉 `0x`、`0b`、`0o` 前缀，不核对前缀是否与所选输入进制一致。例如在十进制模式输入 `0x10` 会被当成十进制 `10`，在二进制模式输入 `0x10` 则会被当成二进制 `10`，导致用户看到与输入字面值不符的结果。现只在前缀与所选进制匹配时去除；前缀与模式不符时按无效输入处理。
- 抽查 URL Parser、Email Normalizer、URL Slug Generator、HTML Entity Converter、CSV/JSON 转换器、Roman Numeral Converter 与 Text to Binary，未确认新的可复现功能问题。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树未安装 TypeScript compiler，命令失败并提示需要先安装 `typescript`；未安装或下载依赖。
- 本轮只修改 `src/app/base-converter/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
