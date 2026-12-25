# 第 4 路第 41 轮：摩尔斯解码避免原型键误识别

- 回看最近提交及 `docs/opt-d-loop40.md`，确认上一轮覆盖时间戳转换器，本轮改查摩尔斯码转换器，未重复此前工具。
- 检查编码/解码、空输入、未知码、单词分隔符与标点边界。发现解码校验使用 `!reverse[code]` 判断码表是否存在；像 `constructor`、`toString` 这类对象原型属性会被当成已存在的 Morse code，随后 `reverse[code]` 返回非字符串函数并在 `.map(...).join` 中抛出运行时异常，而不是显示无效输入提示。
- 改用 `Object.prototype.hasOwnProperty.call(reverse, code)` 判断码表自有键，确保原型属性和未知码都走可控的 invalid 分支。只修改 `src/app/morse-code-converter/page.tsx`，未改共享注册/i18n。
- 回归核验（基于转换逻辑）：`... --- ...` 继续解码为 `SOS`；合法码表中的标点仍可解码；`constructor`、`toString` 和其他未知码现在返回 `invalid: true`，不触发异常；编码路径和单词分隔行为不变。该页面没有复制/下载/清空按钮。本轮未启动服务或进行浏览器交互实测。
- 运行 `npx tsc --noEmit` 与 `git diff --check`，然后 `git add -A` 并用中文提交；不 push、部署或启动常驻服务。

## 后续

- 继续逐个检查尚未覆盖工具的输入输出、边界、异常及复制/下载/清空交互，避免重复既有轮次。
- 每轮小步改动，类型检查后 `git add -A` 并用中文提交；不启动常驻服务、不 push、不部署。
- loop 持续。
