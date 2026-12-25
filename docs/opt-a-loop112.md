# 工具站优化复核：第 112 轮

- 开始前检查近期 `git log` 和第 109–111 轮记录，确认 PDF Split 页数上限、QR Code Generator Wi-Fi 凭据校验等已提交，本轮未重复处理。
- 复核 Images to PDF 时发现 MIME 类型为空但文件扩展名为 `.jpg`/`.jpeg`/`.png`/`.webp` 的常见上传场景会落入 JPEG-only fallback；无 MIME 的 PNG/WebP 会被错误当作 JPEG 解析，导致有效图片无法转换。现在只在 MIME 为空时根据已支持扩展名识别格式，保留 WebP 像素限制及未知格式的旧错误路径。
- 额外查看 SQL Formatter、Regex Tester、Text Deduplicator、Timestamp Converter 和 Images to PDF 的交互/边界逻辑；除上述已确认问题外，本轮未确认其它可复现问题。共享 `FileUpload` 不在允许修改范围，未作改动。
- 按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令提示 “This is not the tsc command you are looking for”；未安装或下载依赖。`git diff --check` 在提交前执行。
- 源码修改仅限 `src/app/images-to-pdf/page.tsx`，未改共享注册/i18n 文件；未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
