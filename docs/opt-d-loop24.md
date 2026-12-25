# 第 4 路第 24 轮：DOCX→HTML 文件名扩展名

- 回看最近提交与 `docs/opt-d-loop23.md`，确认上轮修复图片背景工具文件名；本轮检查 DOCX→HTML 导出文件名。
- 发现输出名使用大小写敏感的 `file.name.replace(".docx", "")`，仅去除首次出现的小写 `.docx`。合法扩展名大写/混合大小写（如 `Report.DOCX`）会保留扩展名并输出 `Report.DOCX.html`；含 `.docx` 的主体也可能被错误截断。无扩展名输入则额外补 `.html` 是合理的回退。
- 改为仅移除末尾 `.docx` 且忽略大小写，并在移除后主体为空时保留原文件名：`Report.DOCX` → `Report.html`，`notes.docx.backup.docx` → `notes.docx.backup.html`，`report` → `report.html`。
- 执行 `npx tsc --noEmit`，通过；未启动常驻服务，未做浏览器端实测。
- 仅修改 `src/app/docx-to-html/page.tsx` 与本记录；未改共享注册/i18n，不 push、不部署。

## 后续

- 继续检查尚未覆盖的工具页面及输入输出、边界、异常、复制/下载/清空交互，避免重复既有记录。
- 每轮小步改动，执行 `npx tsc --noEmit` 后 `git add -A` 并提交中文说明；不启动常驻服务、不 push、不部署。
- loop 持续。

> 注：本轮为代码路径和文件名边界检查，并非浏览器端交互实测。
