# 工具站优化复核：第 152 轮

- 开始前查看近期 `git log` 与第 151 轮记录，确认 Chmod Calculator 的旧复制反馈竞态已修复；本轮不重复该问题，抽查 PDF 页面处理及 Excel 转 CSV 的边界行为。
- 修复 PDF Split 页面选择解析对超长输入缺少上限的问题。逗号分隔输入会先拆分数组再逐项验证，异常大的输入可造成不必要的内存和主线程开销；现在在拆分前限制总字符数，并限制分隔项数量，正常页面范围行为不变。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树没有本地 TypeScript compiler；npx 提示 “This is not the tsc command you are looking for” 并退出 1。未安装或下载依赖，故 tsc 验证受环境限制。
- 仅改工具页面与本文档；未改共享注册/i18n 文件，未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
