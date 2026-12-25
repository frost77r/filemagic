---
name: opt-c-loop84
description: 第 3 路本轮：补齐 IPv4 子网计算器特殊前缀说明
---

# 第 3 路第 42 轮：明确 IPv4 /31 与 /32 子网边界

- 查看近期提交及 `docs/opt-c-loop83.md`：上一轮保护 User-Agent Parser 的复制反馈；本轮继续审查 IPv4 子网计算器的前缀边界。
- 原页面将 `/31` 网络地址与广播地址直接标作可用地址范围，但未说明 RFC 3021 点对点语义；`/32` 也把唯一主机地址列作广播地址。本轮为 `/31` 标明两端都是可用端点，为 `/31`、`/32` 都显式显示没有定向广播地址，并为 `/32` 解释其单地址主机路由语义。
- 保持既有地址/前缀输入校验与常规 `/0` 至 `/30` 计算行为；不改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
---
