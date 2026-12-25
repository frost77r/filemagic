# 第 4 路第 23 轮：图片背景工具文件名保留

- 回看最近提交与 `docs/opt-d-loop22.md`，确认上轮修复 Excel→CSV 单段文件名；本轮继续同类文件名边界检查，针对图片背景颜色工具。
- 检查导出名发现 `file.name.split('.').slice(0, -1).join('.')` 会将无扩展名文件名 `portrait` 变成空主体，生成 `background_changed_.png`；对于点文件名 `.profile` 也会丢弃主体。
- 改为只移除最后一个句点之后的扩展名，并保留无扩展名和以点开头的主体：`portrait` → `background_changed_portrait.png`，`portrait.final.png` → `background_changed_portrait.final.png`，`.profile` → `background_changed_.profile.png`。
- 执行 `npx tsc --noEmit`，通过；未启动常驻服务，未做浏览器端实测。
- 仅修改 `src/app/image-background-color/page.tsx` 与本记录；未改共享注册/i18n，不 push、不部署。

## 后续

- 继续检查尚未覆盖的工具页面及输入输出、边界、异常、复制/下载/清空交互，避免重复既有记录。
- 每轮小步改动，执行 `npx tsc --noEmit` 后 `git add -A` 并提交中文说明；不启动常驻服务、不 push、不部署。
- loop 持续。

> 注：本轮为代码路径和文件名边界检查，并非浏览器端交互实测。
