# 工具页面视觉与可访问性优化：第 116 轮

日期：2026-12-25

## 本轮审查与修改

- 回看第 114–115 轮记录及近期提交，避开已处理的颜色控件分组、IPv4 方向标签和剪贴板反馈问题。
- 检查 Image Converter 的目标格式选择控件。三个按钮用 `aria-pressed` 表示当前选择，但其外层仅有一个未关联表单控件的普通 `<label>`，组名无法可靠地作为按钮组上下文暴露给辅助技术。
- 将格式选择包入带屏幕阅读器可读 legend 的 fieldset，并保留原有可见格式标签、按钮状态、布局和交互。
- 未修改共享注册/i18n文件、公共组件或工具处理逻辑；未启动常驻服务、未部署、未 push。

## 验证

- `git diff --check`：通过。
- `npm exec --no -- tsc --noEmit`：未能运行。当前工作区没有可用的 TypeScript compiler，命令提示需先安装 TypeScript；按要求未安装依赖。

## 变更文件

- `src/app/image-converter/page.tsx`
- `docs/opt-b-loop116.md`

## Git

- 本轮结束前提交；未 push、未部署。
- 未启动常驻服务。

Co-Authored-By: Claude Code <noreply@anthropic.com>
🤖 Generated with [Claude Code](https://claude.com/claude-code)

---
*Round 116 record; commit status is recorded in git history.*
