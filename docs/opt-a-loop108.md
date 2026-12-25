# 工具站优化复核：第 25 轮 loop

- 开始前查看最近 git log 与第 23–24 轮记录，确认 Image Converter 和 Remove EXIF 的解码像素上限已提交，本轮未重复处理。
- 复核 CSV to Excel 时发现，SheetJS 默认读取 CSV 时会推断数字/日期类型；像 `00123`、`00042` 这样的标识符或带前导零的字段可能被转换成数值，导出后信息丢失。读取时启用 `raw: true`，让 CSV 单元格按原始文本保留，避免转换器擅自改写。
- 同轮抽查 PDF Merge/Rotate/Remove Pages、Base Converter、URL Encoder/Decoder、Phone Number Parser、JSON/YAML Converter、CSV/JSON 转换、Math Expression Calculator、XML Formatter、JSON Diff、IPv4 Subnet Calculator、Random Port Generator、File Hash Checker 和 Image Compressor；未确认其它新的可复现问题。
- `git diff --check`：通过。尝试运行 `npx --no-install tsc --noEmit`，但当前环境未安装 TypeScript compiler；未安装或下载依赖。CSV 转 Excel 的运行时验证也因缺少 `xlsx` 依赖而无法执行。
- 本轮源码修改仅限 `src/app/csv-to-excel/page.tsx`，未修改共享注册/i18n 文件；不 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
