---
name: opt-c-loop43
description: 第 3 路第 25 轮：Morse 编解码器未知字符反馈
---

# 第 3 路第 25 轮：Morse 编解码器未知字符反馈

- 回看 `docs/opt-c-loop42.md` 与最近提交，本轮转向较少近期处理的 Morse 编解码器，检查不支持字符与非法 Morse 码的边界表现。
- 原实现会静默丢弃编码时不支持的字符，解码时虽显示替换字符但没有指出非法码，用户难以发现结果不完整。
- 现在编码与解码统一返回转换结果和去重后的非法项；未知字符不再被静默删除，页面以替换字符保留位置，并显示可访问的警告。
- 未修改共享注册/i18n 文件；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`：通过
- `git diff --check`：通过

## 变更文件

- `src/app/morse-code-converter/page.tsx`
- `docs/opt-c-loop43.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>
