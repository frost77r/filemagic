# 工具页面视觉与可访问性优化：第 14 轮

日期：2026-12-25

## 本轮审查与修改

- 回看近期 `git log` 与第 13 轮记录，避免重复处理上一轮已完成的工具页面；继续抽查 IPv4 子网计算器、JSON 转 CSV、Markdown 预览、正则测试器与 YAML 查看器。
- IPv4 Subnet Calculator 的地址输入明确采用文本/小数键盘输入提示并关闭无关自动补全；地址与前缀输入补充高可见度键盘焦点环，深色模式下焦点环偏移色适配页面背景。
- JSON to CSV 的输入/输出文本区补充 `min-w-0`，避免网格子项内容在窄屏撑宽布局；文本区和复制/下载按钮补充统一键盘焦点环及深色模式焦点偏移。
- Markdown Preview 的预览内容和 HTML 输出允许长单词换行，容器/文本区增加最小宽度约束；预览与 HTML 切换按钮补足移动端触控高度。
- Regex Tester 的单条超长匹配结果可在窄屏内断行，避免匹配内容撑开结果列表与页面。
- YAML Viewer 的双栏输入输出与外层容器增加最小宽度约束，按钮补足触控高度，降低窄屏溢出并改善触控使用。
- 未修改共享注册/i18n文件或工具处理逻辑；仅修改 `src/app` 工具页面与本轮记录。未启动常驻服务、未部署、未 push。

## 验证

- `git diff --check`：通过。
- `npx --no-install tsc --noEmit`：未能运行；环境没有安装 TypeScript compiler，npx 返回 “This is not the tsc command you are looking for”，未下载或新增依赖。

## 变更文件

- `src/app/ipv4-subnet-calculator/page.tsx`
- `src/app/json-to-csv/page.tsx`
- `src/app/markdown-preview/page.tsx`
- `src/app/regex-tester/page.tsx`
- `src/app/yaml-viewer/page.tsx`
- `docs/opt-b-loop14.md`

## 本次 loop 14 继续审查

- 在回看近期记录并避开已处理页面后，继续检查文本转换工具的窄屏布局。
- 修复 Text to Binary 页面外层工具卡片、二进制输入/输出及解码结果区域缺少 `min-w-0` / `max-w-full` 约束的问题，避免长连续二进制内容在移动端撑宽页面。
- 为“Copy decoded text”按钮补足 `min-h-11` 触控高度，保持该页操作按钮的一致性。
- 未修改共享注册/i18n文件或工具处理逻辑；未启动常驻服务、未部署、未 push。

## 本次验证

- `git diff --check`：通过。
- `npx --no-install tsc --noEmit`：未能运行；工作区没有本地 TypeScript compiler，npx 返回 “This is not the tsc command you are looking for”，未下载或新增依赖。

## 本次变更文件

- `src/app/text-to-binary/page.tsx`
- `docs/opt-b-loop14.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
