---
name: opt-c-loop29
description: 第 3 路第 11 轮：XML 格式化器输入长度提示
---

# 第 3 路第 11 轮：XML 格式化器输入长度提示

- 回看最近提交与 `docs/opt-c-loop28.md`，确认上一轮已给 JSON 差异比较器增加输入字符数与长度限制提示；本轮检查 XML 格式化器的对应边界体验。
- XML 格式化器的转换逻辑已经限制输入为 200,000 字符，但输入框没有硬上限或当前长度提示，超限内容只能在点击格式化后才报错。现在输入框使用 `maxLength` 并实时显示长度/上限，转换函数中的防御性校验保留。
- 未修改共享注册/i18n 文件，未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

## 变更文件

- `src/app/xml-formatter/page.tsx`
- `docs/opt-c-loop29.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>

---

仓库中 `opt-c-loop11.md` 至 `opt-c-loop28.md` 已有记录，因此按现有连续编号新增 loop29，避免覆盖既有轮次文档。
