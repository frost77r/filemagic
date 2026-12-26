# 第 4 路第 59 轮：JSON 转 XML 接受 Unicode 根元素名

- 回看最近 `git log` 与 `docs/opt-d-loop58.md`，上一轮修复 JSON→TOML 对孤立代理项的处理；本轮检查未重复的 JSON→XML 根元素及数据边界。
- 发现根元素校验只接受 ASCII 字母/数字，导致合法的 Unicode XML 名称（例如 `根`）被拒绝，虽然 XML 1.0 允许 Unicode 字母开头的名称。根元素正则改为 Unicode 属性类别，接受 Unicode 字母、数字与组合标记，同时保留下划线、点、连字符的既有处理、首字符限制和 `xml` 前缀拒绝。
- 静态用例核对：`root` 和 `根` 可通过名称校验；空名称、数字开头及 `xmlRoot` 仍拒绝。JSON 编码/转义逻辑、Copy output、Clear 状态行为未改；本轮未启动服务或进行浏览器交互实测。
- 仅修改 `src/app/json-to-xml/codec.ts` 与本记录，未改共享注册/i18n。`npx tsc --noEmit` 与 `git diff --check` 均通过；按要求以中文提交，不 push、不部署、不启动常驻服务。

## 后续

- 继续逐个检查尚未覆盖工具的输入输出、边界、异常及复制/下载/清空交互，避免重复既有轮次。
- 每轮小步改动，类型检查后 `git add -A` 并用中文提交；不启动服务、不 push、不部署。
- loop 持续。
