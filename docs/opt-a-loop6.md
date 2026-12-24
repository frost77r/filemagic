# 工具站优化复核：第 6 轮（本工作轮次）

- 查看最近提交和 `docs/opt-a-loop21.md`，确认此前 JWT Decoder、JSON Formatter、Text Case Converter、Crontab Generator、PDF、UUID、TOML 和 Image Converter 的已修复问题，本轮没有重复修改。
- 复核 Timestamp Converter 时发现，修改 Unix 时间戳后仍会保留上一次换算出的日期结果，导致输入和展示不再对应；现在编辑时间戳时清除过期结果。同时，复制失败之前没有任何反馈，现显示手动复制提示。
- 复核 IPv4 Subnet Calculator 时发现 `/31` 子网的首末地址按传统子网规则被错误扣除/增加，导致首末地址显示颠倒（例如 `192.0.2.0/31` 显示首地址 `.1`、末地址 `.0`）；现对 `/31` 与 `/32` 保留网络和广播计算出的地址，不额外扣除网络/广播地址。`/31` 可用地址数保持 2，`/32` 保持 1。
- 抽查 Base64 Converter、URL Parser、JSON Diff、IPv4 Converter、JSON/YAML Converter、Base Converter 和 Roman Numeral Converter；未确认其它需要在本轮修改的可复现问题。
- `git diff --check`：通过。`npx --no-install tsc --noEmit`：失败，工作树没有安装 TypeScript compiler（npx 提示需安装 `typescript`）；未安装或下载依赖。
- 本轮仅修改 `src/app/timestamp-converter/page.tsx`、`src/app/ipv4-subnet-calculator/page.tsx` 和本文档；未改共享注册/i18n 文件，不 push、部署或启动常驻服务。变更已提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
