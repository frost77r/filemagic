# 工具站优化复核：第 129 轮

- 开始前查看近期 `git log` 和第 126–128 轮记录，确认 Image Resizer 读取失败、PDF Split 页码展开上限、PDF Reorder 缩略图页数上限等修复已完成，本轮未重复处理。
- 修复 PDF to Images 的格式选择竞态：若用户在多页渲染期间切换 PNG/JPEG，旧实现可能在单个 ZIP 中混入两种内容格式，并以最后选中的扩展名命名各页。现在每次转换开始时固定输出格式，且检查浏览器实际编码 MIME 与请求格式一致。
- 同页增加转换前的 500 页上限。上传大小限制不能限制 PDF 页数；页面按 2x 分辨率逐页渲染并保留全部 ZIP 图像，超大页数可能造成长时间主线程占用和内存压力。超限时给出可读错误，不开始逐页渲染。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`；当前工作树未安装 TypeScript compiler，命令显示 “This is not the tsc command you are looking for” 并退出 1；未安装或下载依赖。
- 源码修改仅限 `src/app/pdf-to-images/page.tsx`，审查记录仅新增于本文件；未改共享注册/i18n 文件，未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
