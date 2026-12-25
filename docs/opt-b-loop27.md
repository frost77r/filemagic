# 工具页面视觉与可访问性优化：第 27 轮

日期：2026-12-25

## 本轮审查与修改

- 回看第 26 轮记录及最近提交，延续未覆盖页面的审查；抽查文件哈希校验页面。
- 文件哈希计算的文件选择错误此前只以告警文本呈现，未与文件控件关联。现在文件控件在错误时暴露 `aria-invalid`，并通过 `aria-describedby` 指向错误说明，辅助技术可直接感知错误状态和原因。
- 未修改共享注册/i18n文件、公共组件或工具处理逻辑；未启动常驻服务、未部署、未 push。

## 验证

- `git diff --check`：通过。
- `npx --no-install tsc --noEmit`：未能运行；当前工作区未安装 TypeScript compiler，命令提示需要先安装 TypeScript。未安装依赖。

## 变更文件

- `src/app/file-hash-checker/page.tsx`
- `docs/opt-b-loop27.md`

## Git

- 本轮结束前提交；不 push、不部署、不启动常驻服务。

## 后续

- 继续审查剩余工具页面的错误关联、长结果窄屏表现和键盘可用性，避免重复最近已修复页面。

Co-Authored-By: Claude Code <noreply@anthropic.com>
🤖 Generated with [Claude Code](https://claude.com/claude-code)
