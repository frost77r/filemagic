---
name: opt-c-loop52
description: 第 3 路本轮：让 Base64 输入上限可见并保留超限反馈
---

# 第 3 路本轮：完善 Base64 输入长度边界

- 回看最近提交与 HTML 实体转换器记录，确认上一轮新增了输入上限、复制和清空操作；本轮继续检查 Base64 转换器的限制行为。
- 原输入框 `maxLength` 直接限制到最大值，用户无法粘贴或键入第 1 个超限字符，因此转换时的超限错误分支无法由 UI 正常触发，且用户没有机会看到具体超限反馈。
- 将输入框上限设为配置值加 1，使超限状态可被检测并交给现有转换错误处理；实际编码/解码仍拒绝超过配置上限的输入。
- 未修改共享注册/i18n 文件；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

## 变更文件

- `src/app/base64-converter/page.tsx`
- `docs/opt-c-loop52.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>
