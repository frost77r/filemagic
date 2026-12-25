# 工具页面视觉与可访问性优化：第 29 轮

日期：2026-12-25

## 本轮审查与修改

- 回看近期提交和第 27—28 轮记录，确认上一轮聚焦 JSON 差异、DOCX 预览和若干移动端宽度问题；本轮继续抽查未近期修改的 PDF 与图片工具页。
- PDF Rotate 的旋转角度按钮在深色模式下悬停背景仍使用浅色 `gray-200`，与暗色按钮底色不协调；补充 `dark:hover:bg-gray-700`。
- PDF to Images 的格式选择 `fieldset` 已有屏幕阅读器 legend，但可见重复标签没有隐藏，格式按钮也只有 PNG/JPEG 文案。将视觉标签标记为装饰，并给按钮加入明确的“Output format”名称；保留 `aria-pressed` 状态供辅助技术识别选择。
- 抽查图片转换/缩放、PDF 拆分/重排和 Excel 转 CSV 的窄屏布局、焦点样式及状态提示；没有对明显超出本轮范围的处理逻辑做改动。
- 未修改共享注册/i18n文件或共享组件；未部署、未 push、未启动常驻服务。

## 验证

- `git diff --check`：通过。
- `npx --no-install tsc --noEmit`：未能运行；工作区未安装本地 TypeScript compiler，npx 提示需要先安装 TypeScript。未安装或新增依赖。

## 变更文件

- `src/app/pdf-rotate/page.tsx`
- `src/app/pdf-to-images/page.tsx`
- `docs/opt-b-loop29.md`

## Git

- 按本轮要求暂存并提交；不 push、不部署。

## 后续

- 继续逐页审查未覆盖工具页的窄屏布局、暗色对比和键盘/屏幕阅读器语义。

Co-Authored-By: Claude Code <noreply@anthropic.com>
🤖 Generated with [Claude Code](https://claude.com/claude-code)
