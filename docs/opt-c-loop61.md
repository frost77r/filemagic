---
name: opt-c-loop61
description: 第 3 路本轮：收紧 IPv4 子网计算器八位组校验
---

# 第 3 路第 19 轮：收紧 IPv4 子网计算器输入校验

- 回看上一轮提交与 `docs/opt-c-loop60.md`：上一轮修复 Email Normalizer 结果更换时的复制状态生命周期；本轮转向 IPv4 子网计算器，避免重复修改最近处理的工具。
- 子网计算器原先接受带前导零的八位组（例如 `010`），浏览器及其他 IPv4 工具对这类写法存在歧义。改为只接受规范 ASCII 十进制八位组（`0` 或不带前导零的 1–3 位数字），并继续拒绝超出 0–255 的值。
- 仅修改 `src/app/ipv4-subnet-calculator/page.tsx` 及本记录；未改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
