# 工具站优化复核：第 17 轮

- 查看近期提交及第 154–155 轮记录，确认最近已处理 Image Resizer 输出扩展名/编码不一致、PDF to Images 渲染像素上限；本轮转查图片转 PDF 错误处理，避免重复。
- 修复 Images to PDF 对每个文件的异常统一覆盖成 `Failed to process <name>`、丢失根因的问题。此前尺寸超限、WebP 转换失败、Canvas 不可用等分支虽然抛出了具体说明，最终都被外层 catch 吃掉，用户只看到无区分的失败提示。现在保留具体原因并附带文件名，便于区分限制错误和真实解码错误。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树没有本地 TypeScript compiler；npx 提示 “This is not the tsc command you are looking for” 并退出 1。未安装或下载依赖，故 tsc 验证受环境限制。
- 仅改 `src/app` 工具页与本文档；不改共享注册/i18n 文件，不 push、不部署、不启动常驻服务。结束前按要求执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
