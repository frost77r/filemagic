# 第 4 路第 21 轮：CSV→Excel 无扩展名文件名

- 回看最新 `git log` 与 `docs/opt-d-loop20.md`，确认上轮修复 JSON→CSV 的空白键名识别；本轮检查 CSV→Excel 文件处理边界。
- 检查转换异常与文件命名，发现输出名使用 `file.name.split('.').slice(0, -1).join('.')`：当合法扩展名 `.csv` 之前没有其他句点时，`report.csv` 被命名为 `.xlsx`（因为 `report` 被当成唯一扩展名丢弃）；对于 `.csv` 以外缀扩展名也不符合该工具仅接受 CSV 的约束。
- 改为只移除末尾 `.csv`（不区分大小写），无主体的点文件名则回退使用原名再加 `.xlsx`；例如 `report.csv` → `report.xlsx`、`sales.q1.csv` → `sales.q1.xlsx`、`.csv` → `.csv.xlsx`。转换内容处理未改。
- 执行 `npx tsc --noEmit`，通过；未启动常驻服务，未做浏览器端实测。
- 仅修改 `src/app/csv-to-excel/page.tsx` 与本记录；未改共享注册/i18n，不 push、不部署。

## 后续

- 继续检查尚未覆盖的工具页面及输入输出、边界、异常、复制/下载/清空交互，避免重复既有记录。
- 每轮小步改动，执行 `npx tsc --noEmit` 后 `git add -A` 并提交中文说明；不启动常驻服务、不 push、不部署。
- loop 持续。

> 注：本轮为代码路径和文件名边界检查，并非浏览器端交互实测。
