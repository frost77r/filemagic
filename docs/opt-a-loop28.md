# 工具站优化复核：第 28 轮

- 开始先核对近期 `git log` 与第 25–27 轮记录，确认 CSV/JSON/PDF 转换、URL Parser 凭据隐藏等已处理，不重复相关修复。
- 复核 Text Deduplicator 时发现，复制结果后切换排序或忽略大小写会改变输出，但仍保留旧的“Copied.”提示。现两项选项变化时清除复制反馈。
- 复核 TOML to JSON 时发现，修改输入后仍保留上次转换的 JSON 及复制成功提示，容易将过期结果误认为当前输入的转换结果。现输入变化时清空旧输出、错误与通知。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令提示需先安装 `typescript` 后失败；未安装或下载依赖。
- 本轮仅修改 `src/app/text-deduplicator/page.tsx`、`src/app/toml-to-json/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
