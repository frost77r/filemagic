# 工具站优化复核：第 109 轮

- 开始前查看近期 git log 与上一轮 `opt-a-loop108.md`，确认 CSV to Excel 已保留 CSV 原始文本，及 Remove EXIF/Image Converter/Image Resizer 图像尺寸防护已提交，本轮未重复处理。
- 复核 PDF Split：整份拆分会逐页创建 PDF 并将每页 PDF bytes 暂存在 JSZip 中，20 MB 文件大小限制不能限制页数，超多页文件可能造成明显浏览器内存压力。现在整份拆分和选页提取均限制最多 500 页，并在超限时给出明确提示；选页范围仍先按现有逻辑校验、去重和排序再判断数量。
- 同轮抽查 Email Normalizer、Excel to CSV、File Security、JSON to TOML/TOML to JSON、ULID Generator、JSON to XML、Image Compressor、JSON Formatter、Morse Code Converter、Base64 Converter 和 Random Port Generator；未确认其它新的可复现问题。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但本工作树未安装 TypeScript compiler，命令提示 “This is not the tsc command you are looking for”；未安装或下载依赖。
- 源码修改仅限 `src/app/pdf-split/page.tsx`，未改共享注册/i18n 文件；未启动常驻服务、未部署、未 push。修复已提交为 `9b17826`。

Co-Authored-By: Claude Code <noreply@anthropic.com>
