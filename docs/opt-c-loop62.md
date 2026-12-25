---
name: opt-c-loop62
description: 第 3 路本轮：规范 IPv4 子网前缀长度输入
---

# 第 3 路第 20 轮：规范 IPv4 子网前缀长度输入

- 回看最近提交与 `docs/opt-c-loop61.md`：上一轮规范 IPv4 子网计算器地址八位组输入；本轮继续检查同一工具的前缀边界，避免重复近期处理的复制反馈等功能。
- 原先前缀使用 `type="number"` 与宽松的数字正则，可能接受 `+24`、`024`、`1e1` 等并非规范 CIDR 前缀形式。改为文本输入配合数字键盘提示，并只接受 0–32 范围内、无符号且无多余前导零的 ASCII 整数；空值、超范围、负数及其它格式仍显示原有无效输入反馈。
- 增加关联输入说明，解释接受范围和规范形式。仅修改 IPv4 子网计算器及本记录；未改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
