# 工具站优化复核：第 115 轮

- 开始前查看近期 `git log` 与第 112–114 轮记录；未重复 Images to PDF 的 MIME 识别和 Email Normalizer 首尾空白修复。本轮抽查 JSON to CSV、URL Parser、IPv4 Subnet Calculator、Phone Number Parser、PDF Reorder/Rotate/Remove Pages、ETA、数学表达式及密码生成等页面。
- 复核 JSON to CSV 时确认导出值可被电子表格当作公式执行：例如输入 `[ {"name":"=1+1"} ]` 后 CSV 会直接包含 `=1+1`，表格软件打开时可能计算该单元格。现对以 `=`, `+`, `@` 开头（包括前置空白/控制字符）以及非纯负数形式的 `-` 开头内容加单引号，保留普通负数数值；修改仅在工具页面内。
- 其余抽查未确认新的本轮可复现缺陷。共享注册/i18n 文件未改。
- 按要求运行 `npx --no-install tsc --noEmit`，当前工作树未安装 TypeScript compiler，命令提示 “This is not the tsc command you are looking for”；未安装或下载依赖。
- 结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
