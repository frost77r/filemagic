# 第 4 路第 51 轮：YAML 转 JSON 拒绝非有限数字

- 回顾近期 git log 与 `docs/opt-d-loop50.md`，确认上一轮处理 JSON 格式化器下载缩进和 `.JSON` 扩展名；本轮检查 JSON/YAML 转换器，未重复前项。
- 对照 YAML → JSON 的解析与序列化路径：YAML 支持 `.nan`、`.inf` 等非有限数字，但 `JSON.stringify` 会将这些数值静默序列化为 `null`，造成数据悄然改变且页面不报错。转换前递归检查数组和对象中的 number，遇到非有限值拒绝输出并走既有错误提示；有限数值及 JSON → YAML 路径不变。
- 按样例验证对象/数组嵌套的有限数字保留，以及 NaN/正负 Infinity 位于根值、数组元素、对象属性时均不生成伪造的 `null` 输出；空 YAML 和语法异常仍清空输出并提示错误。未启动服务或进行浏览器交互实测。
- 运行 `npx tsc --noEmit` 与 `git diff --check`；只改 `src/app/json-yaml-converter/page.tsx` 和本记录，未改共享注册/i18n。完成后 `git add -A` 并中文提交；不 push、不部署、不启动常驻服务。

## 后续

- 继续检查尚未覆盖工具的输入输出、边界、异常及复制/下载/清空交互，避免重复既有轮次。
- 每轮小步改动，类型检查后 `git add -A` 并用中文提交；不启动服务、不 push、不部署。
- loop 持续。
