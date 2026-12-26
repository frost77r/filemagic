# 第 4 路第 62 轮：大小写转换器的 Unicode slug 与 dot case

- 回看 `git log` 与 `docs/opt-d-loop61.md`，上一轮修复了标题/句首大小写的 Unicode 首字母识别；本轮继续检查相邻的文本大小写转换器格式化输出，避免重复前一轮已完成的 Title/Sentence Case 修复。
- 发现 Slug Case 和 Dot Case 仍以 ASCII `\w` 过滤字符，中文、希腊文以及带重音字母等被错误删除；现在用 Unicode 字母、组合标记和数字属性保留这些字符，同时仍过滤标点并沿用现有分隔符规则。
- 静态用例核对：`Hello World` 的 slug/dot 输出仍分别是 `hello-world` / `hello.world`；`你好 世界` 保留为 `你好-世界` / `你好.世界`；`café déjà` 保留重音字符；标点过滤、复制与清空行为未改。本轮未启动服务或进行浏览器交互实测。
- 仅修改 `src/app/text-case-converter/page.tsx` 与本记录，未改共享注册/i18n。将运行 `npx tsc --noEmit` 与 `git diff --check`；按要求提交本轮变更，不 push、不部署、不启动常驻服务。

## 后续

- 继续逐个检查尚未覆盖工具的输入输出、边界、异常及复制/下载/清空交互，避免重复既有轮次。
- 每轮小步改动，类型检查后 `git add -A` 并用中文提交；不启动服务、不 push、不部署。
- loop 持续。
