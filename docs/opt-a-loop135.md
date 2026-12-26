# 工具站优化复核：第 135 轮

- 开始前检查近期 `git log` 与第 134 轮记录，确认 JPG to PDF 已限制批量文件数、输入总量和解码像素；本轮未重复修改。抽查 IPv4 Subnet Calculator、File Hash Checker、QR Code Generator、PDF Split、JSON to TOML、JSON to XML、CSV to JSON、Roman Numeral Converter、Base Converter、Percentage Calculator、ETA Calculator、Image Background Color、Color Converter 和 SVG Placeholder Generator。
- JSON to XML 的 XML 1.0 字符检查漏掉了补充平面末尾的 U+FFFE/U+FFFF 非字符（例如 U+1FFFE）；这些码点不属于 XML 1.0 Char，可能导致生成结果不是有效 XML。现在拒绝所有补充平面末尾两个非字符，保持其它合法补充码点可用。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树没有 TypeScript compiler，npx 提示 “This is not the tsc command you are looking for” 并退出 1；未安装或下载依赖。
- 本轮源码仅修改 `src/app/json-to-xml/codec.ts`，审查记录仅新增于本文；未改共享注册/i18n 文件，未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
