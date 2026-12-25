# 工具站优化复核：第 19 轮

- 开始前查看近期提交及第 17–18 轮记录，确认 TOML 内联表尾逗号、UUID Clipboard 错误和 PDF Reorder 零页校验已处理，本轮未重复修改。
- 复核 Images to PDF 的 WebP 转 PNG 路径时发现，文件大小限制不能阻止高像素尺寸图片解码后分配巨型 Canvas，可能造成浏览器内存压力或页面失去响应。现检查解码宽高为正且总像素不超过 20 MP，再创建 Canvas；失败沿用当前文件处理错误提示和对象 URL 清理路径。
- 复核 PDF Remove Pages、PDF Rotate、PDF Split、JPG to PDF 的页码范围、空文档及格式处理；没有确认其它本轮新问题。
- `git diff --check`：通过。`npx --no-install tsc --noEmit`：失败，当前工作树未安装 TypeScript compiler；未安装或下载依赖。
- 本轮源码修改仅限 `src/app/images-to-pdf/page.tsx`，文档记录于本文；未修改共享注册/i18n 文件，不 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
