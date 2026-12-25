# 第 4 路第 31 轮：邮箱规范化器单独回车换行识别

- 回看最近提交与 `docs/opt-d-loop30.md`，本轮继续检查尚未覆盖的邮箱规范化器输入边界。
- 发现 `normalizeEmails` 只按 LF/CRLF 分行（`/\r?\n/`），未识别合法文本中的单独 CR 换行。粘贴 `a@example.com\rb@example.org` 时会将两行误判成一个含控制字符的邮箱地址，而不是分别处理。
- 改为 `/\r\n|\n|\r/`，按照 CRLF、LF、CR 分隔行；行号、空行策略和其余校验逻辑不变。回归输入 `a@example.com\r\nb@example.org`、`a@example.com\nb@example.org`、`a@example.com\rb@example.org` 均应得到两条记录，LF/CRLF 既有行为保持不变。
- 运行 `npx tsc --noEmit` 与 `git diff --check` 验证。仅修改 `src/app/email-normalizer/page.tsx` 与本记录；未改共享注册/i18n，不 push、不部署、不启动常驻服务。

## 后续

- 继续检查尚未覆盖工具的输入输出、边界、异常及复制/下载/清空交互，避免重复既有记录。
- 每轮小步修改，运行 `npx tsc --noEmit` 后 `git add -A` 并以中文提交；不启动常驻服务、不 push、不部署。
- loop 持续。

> 注：本轮通过代码路径及分隔符回归用例核验，并非浏览器端交互实测。
