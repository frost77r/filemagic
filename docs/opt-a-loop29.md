# 工具站优化复核：第 29 轮

- 开始先核对近期提交与第 27–28 轮记录，确认 CSV/JSON/TOML 转换、列表去重器反馈等修复已完成；本轮没有重复相关改动。
- 复核 DOCX to HTML 时发现，重新选文件后旧 HTML 预览仍留在页面；快速连续处理时旧文件的异步解析也可能晚于新选择并更新预览。现文件选择即清空旧预览，并以请求序号阻止过期转换结果写入；同时按大小写不敏感方式移除 `.docx` 后缀，避免大写扩展名生成 `name.DOCX.html`。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，npx 提示需先安装 `typescript` 后失败；未安装或下载依赖。
- 本轮仅修改 `src/app/docx-to-html/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
