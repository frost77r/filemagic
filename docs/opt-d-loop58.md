# 第 4 路第 58 轮：JSON 转 TOML 拒绝孤立 Unicode 代理项

- 回顾最近提交与 `docs/opt-d-loop57.md`，最近几轮均检查 HTML 实体编码器，本轮转到 JSON→TOML，不重复既有修复。
- 发现 `JSON.parse` 可以得到包含孤立 UTF-16 代理项的 JS 字符串或对象键（如 `{"x":"\\ud800"}`）。TOML 字符串要求有效 Unicode；直接用 `JSON.stringify` 输出会产生 TOML 无法表达的代理项转义，结果不是可靠可移植的 TOML。现在所有输出字符串及键在序列化前检查代理对，发现孤立高/低代理项即以明确错误拒绝；有效代理对仍正常保留。
- 用例检查：普通 ASCII、有效 emoji 字符串、含有效代理对的键可正常序列化；`{"x":"\\ud800"}` 和 `{"\\udc00":1}` 报出不可表示的代理项错误。页面仍支持 Convert、Copy output 和 Clear，输入编辑会清除旧结果/提示；未启动服务或进行浏览器交互实测。
- 只改 `src/app/json-to-toml/codec.ts` 与本记录，未改共享注册/i18n。运行 `npx tsc --noEmit` 与 `git diff --check` 后 `git add -A` 并中文提交；不 push、不部署、不启动常驻服务。

## 后续

- 继续逐个检查尚未覆盖工具的输入输出、边界、异常及复制/下载/清空交互，避免重复既有轮次。
- 每轮小步改动，类型检查后 `git add -A` 并用中文提交；不启动服务、不 push、不部署。
- loop 持续。
