---
name: opt-c-loop24
description: 第 3 路第 6 轮：IBAN 与 JSON/YAML 转换器边界审查
---

# 第 3 路第 6 轮：IBAN 与 JSON/YAML 转换器边界审查

- 回看近期 `git log` 与 `docs/opt-c-loop23.md`：上一轮已完善邮箱规范化输入大小；本轮未重复修改近期已处理的 Base64、二维码、文件哈希、JSON 格式化等工具。
- IBAN 校验器新增 512 字符输入上限和 `maxLength`，超长输入在规范化前直接拒绝，避免无意义的逐字符 MOD-97 计算，并补齐各语言提示。
- JSON/YAML 转换器新增 200,000 字符输入限制、字符计数与 1,000,000 字符输出限制；YAML 转 JSON 增加对象节点与循环/别名重复引用保护，避免小输入展开成超大结果。
- 运行 `npx tsc --noEmit` 与 `git diff --check` 通过。未修改共享注册/i18n 文件，未启动常驻服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>

---

## 本轮待继续

- 下一轮继续从未近期修改的工具中挑选一个明确的边界或错误处理问题，优先检查仍缺少输入上限、异步过期状态保护或结果复制反馈的页面。
- JSON/YAML 转换器的超限提示目前复用通用无效输入文案，以保持不改共享 i18n 文件；如整合轮统一翻译键，可再补充专门提示。

## 验证

```text
npx tsc --noEmit  # 通过
git diff --check   # 通过
```

## 变更文件

- `src/app/iban-validator/page.tsx`
- `src/app/json-yaml-converter/page.tsx`
- `docs/opt-c-loop24.md`

---

## 变更说明

- 本轮没有新增工具目录，也没有修改共享注册或共享 i18n 文件；仅完善既有工具的输入、输出和内存安全边界。
- 由于并行审查代理的模型权限不可用，候选审查由主线直接完成，避免重复修改最近已处理的页面。

Co-Authored-By: Claude Code <noreply@anthropic.com>
