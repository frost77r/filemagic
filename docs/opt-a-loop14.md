# 工具站优化复核：第 14 轮

- 开始前检查近期 `git log` 及第 124–125 轮记录，确认 Images to PDF 解码尺寸、Image Background Color 对象 URL、Docker run to Compose 运行选项等已修复；本轮未重复处理。
- 继续审查 Math Expression Calculator、Base Converter、IPv4 Subnet Calculator、Random Port Generator、Percentage Calculator、ETA Calculator、MIME Type Lookup、IPv6 ULA Generator、JWT Decoder、Word Counter、Text Deduplicator、Text to Binary、Timestamp Converter 和 URL Encoder/Decoder 的计算、输入边界及交互状态。
- 修复 Random Port Generator 对排除端口构造候选集时的重复线性查找：每个候选端口此前都要遍历全部排除范围，极端合法输入可能导致大量无谓工作。改用范围差分表一次标记并筛选端口，并限制排除列表长度为 4096 字符，避免超大输入消耗资源；保留重叠排除范围语义及安全随机抽样。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树没有 TypeScript compiler，命令退出 1 并提示需要安装 TypeScript；未安装或下载依赖。
- 源码修改仅限 `src/app/random-port-generator/page.tsx`，本轮记录仅新增于本文件；未修改共享注册/i18n 文件，未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
