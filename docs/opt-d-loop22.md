# 第 4 路第 22 轮：Excel→CSV 文件名扩展名处理

- 回看最新 `git log` 与 `docs/opt-d-loop21.md`，确认上轮处理 CSV→Excel 的单段文件名输出错误；本轮检查同类 Excel→CSV 文件名边界。
- 检查转换逻辑发现输出名使用 `file.name.split('.').slice(0, -1).join('.')`：当合法文件名为 `report.xlsx` 或 `report.xls` 时，`report` 会被当作唯一扩展名丢弃，导致下载名变成 `_Sheet1.csv`；多段文件名虽然正常，但点文件名也可能产生空主体。
- 改为仅移除末尾 `.xlsx` 或 `.xls`（不区分大小写），并在主体为空时回退原名；因此 `report.xlsx` → `report_Sheet1.csv`、`sales.q1.xls` → `sales.q1_Sheet1.csv`，不会再丢失主体。
- 执行 `npx tsc --noEmit`，通过；未启动常驻服务，未做浏览器端实测。
- 仅修改 `src/app/excel-to-csv/page.tsx` 与本记录；未改共享注册/i18n，不 push、不部署。

## 后续

- 继续检查尚未覆盖的工具页面及输入输出、边界、异常、复制/下载/清空交互，避免重复既有记录。
- 每轮小步改动，执行 `npx tsc --noEmit` 后 `git add -A` 并提交中文说明；不启动常驻服务、不 push、不部署。
- loop 持续。

> 注：本轮为代码路径和文件名边界检查，并非浏览器端交互实测。
