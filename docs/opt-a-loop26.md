# 工具站优化复核：第 26 轮

- 开始前检查近期 `git log` 与第 22–25 轮记录，确认电话号码示例状态、PDF Reorder 异步缩略图、图片对象 URL、密码生成器和百分比计算器复制提示等问题已处理；本轮没有重复修改。
- 复核 URL Parser 时发现，凭据检测只检查 authority 中是否存在 `@`。URL 标准会剥离空用户名/密码标记，因此 `https://@example.com` 可能被当作无凭据 URL，原始输入中的敏感凭据片段就会照常显示。现改为依据解析后的 `username` 或 `password` 判断是否隐藏原始 URL，覆盖仅用户名、仅密码及标准解析后可见的凭据情况。
- 抽查数学表达式、IPv4 子网、秒表、ETA、SVG Placeholder、MAC/ULID/随机端口、Meta Tag、IPv6 ULA、Docker Run to Compose、设备信息、QR、Palette、密码强度/生成、CSV/JSON 转换、Email Normalizer、Markdown Preview、HTML Entity、IBAN、Unicode 等页面；未确认其它新的可复现问题。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令提示需先安装 `typescript` 后失败；未安装或下载依赖。
- 本轮仅修改 `src/app/url-parser/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
