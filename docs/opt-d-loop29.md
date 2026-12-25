# 第 4 路第 29 轮：文本大小写转换 Unicode 字符处理

- 回看 `git log` 与 `docs/opt-d-loop28.md`，转向未覆盖的文本大小写转换器。
- 发现 Toggle Case 使用 `split("")` 按 UTF-16 码元切分。对补充平面大小写字母转换时，逐个代理项调用大小写转换不能正确改变大小写。改为 `Array.from` 按 Unicode 码点遍历；普通 ASCII 大小写反转不变，非大小写码点保持原样。
- 回归用例：`AbC` → `aBc`；`A😀B` → `a😀b`（emoji 保持）；Deseret 大写字母 `𐐀` → 小写 `𐐨`。使用 Node 对比旧逻辑与新逻辑验证补充平面案例。
- 验证 `npx tsc --noEmit` 与 `git diff --check`。未启动常驻服务，未改共享注册/i18n，不 push、不部署；代码路径核验，非浏览器交互实测。

## 后续

- 继续逐个检查尚未覆盖工具的输入输出、边界、异常、复制/下载/清空交互，避免重复既有记录。
- 每轮小步修改，运行 `npx tsc --noEmit` 后 `git add -A` 并以中文提交；不 push、不部署、不启动常驻服务。
- loop 持续。
