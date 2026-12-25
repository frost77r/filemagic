# 工具站优化复核：第 33 轮

- 开始核对近期 `git log` 与第 31–32 轮记录，确认 Timestamp Converter、JWT Decoder、Image Converter、ETA Calculator 等最近修复已完成；本轮改看 JSON to XML，未重复既有改动。
- 复核 JSON to XML 时发现两处可复现问题：转换后编辑 JSON 或根元素名称仍保留旧 XML，使显示结果与当前设置不一致；此外，`JSON.parse` 会将超出 JavaScript 精确表示范围的数字悄悄舍入（例如 `9007199254740993`），导出 XML 会丢失原始数值。现输入/根名称变化时清除过期结果与反馈，并在解析前拒绝非有限、负零及无法精确往返表示的数字。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令失败并提示需先安装 `typescript`；未安装或下载依赖。
- 本轮仅修改 `src/app/json-to-xml/page.tsx`、`src/app/json-to-xml/codec.ts` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
