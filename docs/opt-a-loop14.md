# 工具站优化复核：第 14 轮

- 先检查近期提交与第 13–21 轮记录，确认 PDF 页码解析、Base Converter 前缀、Regex Tester 匹配、Image Converter URL、TOML 内联表、UUID 剪贴板、PDF canvas/下载 URL、JSON Formatter 状态、Text Case Converter 剪贴板、JWT 结构等修复已处理；本轮未重复修改。
- 复核 Image Resizer 时发现，连续选择不同图片时，较早选择的异步尺寸读取可能晚到并覆盖当前图片尺寸；读取失败也没有清除旧尺寸。另外宽高为 0 或无效值时会尝试创建 canvas，可能失败或产生错误结果。现用选择序号忽略过期读取，失败/清除选择时清理尺寸状态，并在处理前校验宽高为正整数；重新选图时清除旧的成功提示。
- 复核 Remove EXIF 时发现，对象 URL 只在成功编码后释放，加载/Canvas/编码失败会泄漏；`toBlob()` 返回 null 也会被当作有效 Blob 加入结果。现将 URL 回收放进 `finally`，并拒绝空编码结果。
- 抽查 PDF Merge、Images to PDF、JPG to PDF、DOCX to HTML、Excel/CSV 转换、JSON↔CSV/YAML、密码生成、MAC/ULID/UUID、文件哈希、ETA、百分比、MIME Lookup、Keyboard Key Code 等页面；没有确认其它本轮可复现问题。
- `git diff --check`：通过。按要求执行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，npx 提示这不是 tsc 命令；未安装或下载依赖。
- 本轮仅修改 `src/app/image-resizer/page.tsx`、`src/app/remove-exif/page.tsx` 和本文档；不改共享注册/i18n 文件，不 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
