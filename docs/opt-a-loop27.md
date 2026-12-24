# 工具站优化复核：第 27 轮

- 开始先核对近期 `git log`、第 25–26 轮记录及 Batch 4/5/6/10–12 的既有审查结论，确认百分比复制反馈、URL Parser 凭据隐藏、PDF/图片异步状态等已完成；本轮没有重复这些修复。
- 复核 JSON to CSV 时发现，缺失字段直接读取 `row[key]`，当列名恰好是 `toString`、`constructor` 等继承属性名时，缺失单元格会被误转成原型函数文本，而不是空值。现在仅在行对象自身拥有该键时读取值，避免原型链污染输出。
- 复核 Excel to CSV 时发现，连续快速选择文件时，旧文件的异步解析可能晚于新文件完成并覆盖当前工作表选择；同时新文件选择期间旧工作表仍短暂可见。现加入选择请求序号、立即清理旧工作表状态，并忽略过期解析结果；处理时也只使用当前文件仍存在的工作表名。
- 复核 PDF to Images 时发现，PDF.js worker 被配置为 cdnjs 外部地址，工具在处理文件时可能发起外部网络请求，违反页面“本地处理”承诺且依赖 CDN 可用性。现禁用 worker，改为浏览器主线程本地解析，不再依赖 CDN worker。
- `git diff --check`：通过。按要求运行 `npx tsc --noEmit`，但当前工作树未安装 TypeScript compiler，npx 提示 `This is not the tsc command you are looking for` 后失败；未安装或下载依赖。
- 本轮仅修改 `src/app/excel-to-csv/page.tsx`、`src/app/json-to-csv/page.tsx`、`src/app/pdf-to-images/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
