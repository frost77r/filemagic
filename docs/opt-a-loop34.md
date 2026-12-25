# 工具站优化复核：第 34 轮

- 开始前核对近期 `git log`、第 32–33 轮文档及历史工具页修复，确认上一轮 JSON to XML 修复已提交；本轮继续复核 Markdown Preview、Text Case Converter 和 MAC Address Generator。
- Markdown Preview 将每个 Markdown 行分别渲染为列表，导致相邻列表项变成多个独立 `<ul>`；现将连续列表项合并为同一列表，并在非列表块处正确结束。
- Text Case Converter 的 Sentence case 仅大写句首，未将其余字符转为小写（如 `HELLO WORLD. NEXT SENTENCE`）；现先小写全文再大写句首。
- MAC Address Generator 错误要求 `isSecureContext === true`，但生成只依赖可用的 `crypto.getRandomValues()`。在浏览器提供该 API 的非安全上下文会无故拒绝生成；现仅按随机 API 是否可用判断。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树未安装 TypeScript compiler，命令失败并提示需先安装 `typescript`；未安装或下载依赖。
- 继续复核已完成的工具页审计结果：Markdown Preview、Text Case Converter 与 MAC Address Generator 的三项可复现问题已在本轮修复；其余委派审计因模型 API 403 未产出结果，故没有把失败任务当成无问题结论，也没有据此新增修改。补充抽查 URL 编码器、列表转换器、JSON 转 CSV 与 YAML Viewer，未确认新的可复现问题。
- 本轮最终复验：`git diff --check` 通过；`npx --no-install tsc --noEmit` 仍因缺少 TypeScript compiler 失败，未安装依赖。


Co-Authored-By: Claude Code <noreply@anthropic.com>
