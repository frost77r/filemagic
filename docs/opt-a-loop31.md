# 工具站优化复核：第 31 轮

- 开始核对近期 `git log` 与第 29–30 轮记录，确认 DOCX 预览、ETA Calculator、IBAN Validator、Image Compressor 等上一轮修复已完成；本轮未重复这些改动。
- 复核 Timestamp Converter 的日期转时间戳路径时发现，`new Date(year, ...)` 会把 0–99 年自动映射到 1900–1999 年，导致公元 0000–0099 年日期不能正确往返转换。现改用 `setFullYear` 显式设置完整年份，并保持原有字段回读校验以拒绝无效日期。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令提示需先安装 `typescript` 后失败；未安装或下载依赖。
- 本轮仅修改 `src/app/timestamp-converter/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
