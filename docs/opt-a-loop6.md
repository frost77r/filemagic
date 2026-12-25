# 工具站优化复核：第 6 轮

- 开始前检查 `git log` 和最近一轮记录，确认 CSV to Excel 原始值、Remove EXIF/Image Converter/Image Resizer 解码与尺寸上限已完成，未重复这些改动。
- 审查 DOCX to HTML 的 HTML 清理逻辑时发现，转换结果会保留 `http(s)` 图片 URL。预览时浏览器会向外部服务器请求图片，可能泄露用户访问信息，而且这与本地转换/清理的预期不符。现在仅保留受限格式的 base64 内嵌图片，移除所有远程图片 `src`；链接仍按原有安全规则处理。
- 同轮检查 IPv6 ULA Generator、Random Port Generator、IPv4 Subnet Calculator、File Hash Checker、JSON to CSV、IPv4 Converter、ETA Calculator、Percentage Calculator、Password Generator、Chmod Calculator、Docker run to Compose 和 CSV to JSON；未发现其他确认的真实缺陷。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但 TypeScript compiler 未安装，命令无法执行；未安装或下载依赖。
- 本轮源码仅修改 `src/app/docx-to-html/page.tsx`，未改共享注册/i18n 文件；未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
