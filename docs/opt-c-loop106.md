---
name: opt-c-loop106
description: 第 3 路本轮：JSON 转 XML 输入规模与递归深度边界
---

# 第 3 路第 64 轮：JSON 转 XML 输入规模与递归深度边界

- 查看最近提交与 `docs/opt-c-loop105.md`；上一轮强化 JSON 转 CSV 导出边界，本轮继续检查相邻的 JSON 转 XML 编码器。
- 对输入限制 500,000 字符，并在递归渲染前迭代检查结构深度（最多 100 层）和值数量（最多 100,000 个），超限时返回明确错误，避免深度过大导致递归栈溢出或大输入长时间占用页面。
- 未改变 XML 标签映射、转义或根元素校验行为。

## 验证

- `npx tsc --noEmit` 通过。
- `git diff --check` 通过。
- 未修改共享注册/i18n，未启动常驻服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>
