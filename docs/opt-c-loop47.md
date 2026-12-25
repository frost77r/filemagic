---
name: opt-c-loop47
description: 第 3 路第 29 轮：图片转换失败路径释放对象 URL
---

# 第 3 路第 29 轮：图片转换失败路径释放对象 URL

- 回看 `docs/opt-c-loop46.md` 与最新提交，避免重复 Crontab 字段校验等已处理问题，本轮检查图片转换器的失败清理路径。
- 图片转换中，图片加载或 canvas/toBlob 失败时会跳过原先位于成功路径里的 `URL.revokeObjectURL`，导致临时对象 URL 持有的资源未及时释放；现在使用 `finally` 确保成功和异常路径都回收 URL。
- 未修改共享注册/i18n 文件；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`：通过
- `git diff --check`：通过

## 变更文件

- `src/app/image-converter/page.tsx`
- `docs/opt-c-loop47.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>
