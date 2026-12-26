# 第 4 路第 61 轮：文本大小写转换支持 Unicode 单词

- 回看 `git log` 与 `docs/opt-d-loop60.md`，上一轮完成 JSON→XML Unicode 对象键名修复；本轮检查文本大小写转换器的输入输出边界。
- 发现 Title Case 与 Sentence Case 使用 `\w`，它只覆盖 ASCII 字母、数字和下划线。中文、希腊文、带重音拉丁字母等输入不会被识别为单词首字符，导致标题/句首转换结果错误或保持全小写。现在改为 Unicode 字母/数字属性匹配，并先将标题文本整体转小写；Sentence Case 仍只在开头和 `. ! ?` 后的空白处转换首字符，原有 ASCII 行为保持。
- 静态用例核对：`hello world` → `Hello World`、`hello. world` → `Hello. World`；Unicode 字母（如 `éCOLE déjà`）可正确转换；标点、换行、复制按钮和清空逻辑未改。本轮未启动服务或进行浏览器交互实测。
- 仅修改 `src/app/text-case-converter/page.tsx` 与本记录，未改共享注册/i18n。`npx tsc --noEmit` 与 `git diff --check` 均通过；不 push、不部署、不启动常驻服务。

## 后续

- 继续逐个检查尚未覆盖工具的输入输出、边界、异常及复制/下载/清空交互，避免重复既有轮次。
- 每轮小步改动，类型检查后 `git add -A` 并用中文提交；不启动服务、不 push、不部署。
- loop 持续。
