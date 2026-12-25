# 第 4 路第 46 轮：URL 解析器解码路径和凭据字段

- 回看最近提交及 `docs/opt-d-loop45.md`，确认上一轮覆盖正则测试器，本轮改查 URL 解析器，未重复此前工具。
- 检查绝对 URL 校验、密码隐藏/复制、重复查询参数和清空行为。发现界面标注查询参数为 decoded，但 URL 的 username、password 与 pathname 直接展示 `URL` API 返回的 percent-encoded 字段；例如 `/a%20b` 被展示为 `/a%20b` 而非 `/a b`，百分号编码凭据 reveal 后也未按预期解码。Malformed percent escapes 在 WHATWG URL 中可能被保留，因此不能直接调用 `decodeURIComponent` 并让渲染崩溃。
- 增加容错解码辅助函数：解码成功则展示解码文本，解码失败则回退原字段；应用于 username、password（仅在 reveal 时显示）和 pathname。密码复制沿用隐藏保护，revealed 时复制解码后的显示值。只修改 `src/app/url-parser/page.tsx`，未改共享注册/i18n。
- 回归核验（基于浏览器 URL API 语义与辅助函数）：`https://example.com/a%20b` 的路径显示 `/a b`；编码用户名/密码显示解码形式但密码仍默认遮蔽；密码复制在遮蔽状态仍输出 `(hidden)`、revealed 后与显示值一致；不合法百分号编码安全回退为原文本而不抛异常；查询参数的重复项、清空及原始 URL 复制路径不变。本轮未启动服务或进行浏览器交互实测。
- 运行 `npx tsc --noEmit` 与 `git diff --check`，然后 `git add -A` 并用中文提交；不 push、部署或启动常驻服务。

## 后续

- 继续逐个检查尚未覆盖工具的输入输出、边界、异常及复制/下载/清空交互，避免重复既有轮次。
- 每轮小步改动，类型检查后 `git add -A` 并用中文提交；不启动常驻服务、不 push、不部署。
- loop 持续。
