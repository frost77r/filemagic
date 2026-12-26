# 工具站优化复核：第 18 轮

- 开始前查看近期 `git log` 与第 154–155、17 轮记录，确认最近已完成 Image Resizer 扩展名匹配、PDF to Images 像素上限、Images to PDF 错误原因保留；本轮转查 JSON/CSV 转换，不重复上述修复。
- 修复 JSON to CSV 对超大输入及过深/过多 JSON 结构缺少资源边界的问题。现在限制输入为 200,000 字符、JSON 最多 10,000 个值且深度最多 100 层，并显示对应限制提示，避免同步解析/递归转换对页面造成不必要阻塞。

## 验证结果

- `git diff --check`：通过。
- `npx --no-install tsc --noEmit`：失败，当前工作树没有 TypeScript compiler；npx 提示需安装 `typescript`。未安装或下载依赖。
- 仅修改 `src/app/json-to-csv/page.tsx` 与本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。
- 已执行 `git add -A` 并提交；提交后补本文档记录，随后再次暂存提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
