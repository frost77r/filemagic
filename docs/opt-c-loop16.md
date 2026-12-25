# 第 3 路第 16 轮：URL Parser 凭据遮蔽

- 回看最近提交和上一轮记录：近期处理了 UUID/百分比复制反馈、正则匹配截断及多项转换器边界；本轮检查 URL Parser 的敏感信息呈现。
- 发现 URL 含 `user:password@host` 时只遮蔽密码，用户名仍直接显示在字段中；且“Reveal password”控件只适用于存在密码的情况。现在默认同时遮蔽 username/password，并将显隐控件改为“Reveal/Hide credentials”，适用于仅用户名或用户名加密码的 URL。
- 字段复制遵循当前可见状态；隐藏状态下复制凭据字段会复制遮蔽文本，显式揭示后可复制原值。原 URL 仍在含凭据时隐藏。
- 仅修改 `src/app/url-parser/page.tsx` 及本记录；未改共享注册/i18n，不启动常驻服务、部署或 push。
- 本轮运行 `npx tsc --noEmit` 与 `git diff --check`，随后按要求暂存并创建中文提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
