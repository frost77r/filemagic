# 工具站优化复核：第 34 轮

- 开始前核对近期 `git log`、第 32–33 轮文档及历史工具页修复，确认上一轮 JSON to XML 修复已提交；本轮继续复核 Markdown Preview、Text Case Converter 和 MAC Address Generator。
- Markdown Preview 将每个 Markdown 行分别渲染为列表，导致相邻列表项变成多个独立 `<ul>`；现将连续列表项合并为同一列表，并在非列表块处正确结束。
- Text Case Converter 的 Sentence case 仅大写句首，未将其余字符转为小写（如 `HELLO WORLD. NEXT SENTENCE`）；现先小写全文再大写句首。
- MAC Address Generator 错误要求 `isSecureContext === true`，但生成只依赖可用的 `crypto.getRandomValues()`。在浏览器提供该 API 的非安全上下文会无故拒绝生成；现仅按随机 API 是否可用判断。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树未安装 TypeScript compiler，命令失败并提示需先安装 `typescript`；未安装或下载依赖。
- 本轮仅修改 `src/app/markdown-preview/page.tsx`、`src/app/text-case-converter/page.tsx`、`src/app/mac-address-generator/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
