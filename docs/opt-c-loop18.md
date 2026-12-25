# 第 3 路第 5 轮：子网前缀严格校验

- 回看近期提交及 `docs/opt-c-loop17.md`：上一轮为进制转换器添加负数支持；本轮转查 IPv4 子网计算器，避免重复。
- 前缀位数原本直接经 `Number()` 转换，空字符串会变成 `0`，带小数/指数的文本也可能被宽松接受。现在仅接受十进制整数字符串，再验证范围 `0–32`，避免空值意外计算成 `/0` 或不规范输入落入结果。
- 仅修改 `src/app/ipv4-subnet-calculator/page.tsx` 及本记录；未改共享注册/i18n，不启动常驻服务、部署或 push。
- 验证 `npx tsc --noEmit` 与 `git diff --check`，随后按要求暂存并创建中文提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
