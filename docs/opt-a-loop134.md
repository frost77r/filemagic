# 工具站优化复核：第 134 轮

- 开始前检查近期 `git log` 与第 133 轮记录，确认 Images to PDF 已增加批量数量、输入大小和累计像素上限；本轮审查 JPG to PDF，未重复修改该工具。
- JPG to PDF 原先每张上传文件虽限制 10 MB，但可持续追加文件；同时没有解码像素限制，许多或单张超大尺寸图片仍可能造成浏览器/PDF 内存压力。现增加最多 100 张、输入合计 100 MB、单图 20 MP 和累计 100 MP 的处理前/逐图限制，并对空文件列表、格式与图片解码失败给出错误，不进入未受控 PDF 处理。对象 URL 在成功或异常路径均会释放。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树没有 TypeScript compiler，命令提示 “This is not the tsc command you are looking for” 并退出 1；未安装或下载依赖。
- 源码仅修改 `src/app/jpg-to-pdf/page.tsx`，审查记录仅新增于本文；未改共享注册/i18n 文件，未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
