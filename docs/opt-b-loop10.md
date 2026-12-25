# 工具页面视觉与可访问性优化：第 10 轮

日期：2026-12-25

## 本轮审查与修改

- 回看近期 `git log` 与第 9 轮记录，避开已处理的 PDF 重排键盘焦点、暗色焦点对比度等问题。
- 检查 URL Encoder/Decoder 的 Encode/Decode 切换控件。原控件只有视觉上的两个按钮，未提供可靠的按钮组上下文；使用键盘或屏幕阅读器时不易理解两个 `aria-pressed` 按钮属于同一组选项。将切换控件改为带屏幕阅读器可读 `legend` 的 `fieldset`，保留原有布局、按钮状态和焦点样式。
- 检查 PDF to Images 的 PNG/JPEG 输出格式选择。原有普通 `label` 并未程序化关联两个格式按钮，无法作为组名为 `aria-pressed` 状态提供上下文。将输出格式选择改为带隐藏 `legend` 的 `fieldset`，保留可见提示文字、按钮交互和响应式布局。
- 检查 Image Resizer 的“Explore more”工具卡片。此前整卡链接没有键盘焦点指示；在窄屏或长译文下链接文字也可能挤压图标、造成布局溢出。为五个整卡链接增加浅/深主题的 `focus-visible` ring、最小触控高度，并允许链接文案换行且不挤压图标；保留卡片布局和跳转目标。
- 未修改共享注册/i18n 文件、公共组件或工具处理逻辑；未启动常驻服务、未部署、未 push。

## 验证

- `git diff --check`：通过。
- `npm exec --no -- tsc --noEmit`：未能运行。工作区没有可用的 TypeScript compiler，npm 提示需要安装 TypeScript；按要求未安装依赖。

## 变更文件

- `src/app/url-encoder-decoder/page.tsx`
- `src/app/pdf-to-images/page.tsx`
- `src/app/image-resizer/page.tsx`
- `docs/opt-b-loop10.md`

## Git

- 本轮结束前提交；未 push、未部署。
- 未启动常驻服务。

Co-Authored-By: Claude Code <noreply@anthropic.com>

---
*Round 10 record; commit status is recorded in git history.*
