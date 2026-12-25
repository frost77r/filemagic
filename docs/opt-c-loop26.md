---
name: opt-c-loop26
description: 第 3 路第 8 轮：字数统计的 Unicode 与多语言边界
---

# 第 3 路第 8 轮：字数统计的 Unicode 与多语言边界

- 回看 git log 和 `docs/opt-c-loop25.md`：上一轮已给电话号码解析器补输入长度上限；本轮选择近期未触及的字数统计器，避免重复。
- 原字数统计以空白分割单词、以 UTF-16 code unit 计字符，并只把 ASCII 句号/问叹号当作句界，对中日韩文本和 emoji 等 Unicode 字符统计不准。现优先使用 `Intl.Segmenter` 识别语言相关词段、用户感知字符及 grapheme；运行环境不支持时回退到 Unicode code point 统计，并补充中日文句末标点。
- 未改共享注册/i18n 文件，未启动常驻服务、部署或 push。

## 验证

```text
npx tsc --noEmit
 git diff --check
```

两项检查均通过。

## 变更文件

- `src/app/word-counter/page.tsx`
- `docs/opt-c-loop26.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>
