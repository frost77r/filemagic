# 工具站优化复核：继续审查（第 84 轮）

- 开始前检查最近提交及第 80–83 轮记录，避开近期修复的图片转换/EXIF ZIP 命名、TOML 控制字符和 PDF 重排导出竞态。本轮继续抽查数学表达式、密码生成、CSV/JSON、YAML、XML、图片转 PDF、PDF 转图片、PDF 合并、表格转换和元数据工具等页面。
- 修复图片转 PDF 对 MIME 类型为空的合法图片文件误判为 JPEG 的问题：现在在浏览器未提供 MIME 时按 `.jpg`/`.jpeg`、`.png`、`.webp` 扩展名选择实际解码器，避免 PNG/WebP 被错误交给 JPEG 解码。
- 其余抽查未确认新的高置信且适合在限定范围内修复的问题；结论仅覆盖本轮静态抽样，不代表所有工具已穷尽审查。共享注册/i18n 文件不在本轮修改范围内。
- 按要求运行 `npx --no-install tsc --noEmit` 验证；如当前工作树缺少 TypeScript compiler，将如实记录未完成及命令结果。另运行 `git diff --check`。
- 本轮仅修改 `src/app/images-to-pdf/page.tsx` 和本文档；不 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
