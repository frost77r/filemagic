# 工具站优化复核：第 117 轮

- 开始前查看近期 `git log` 与第 114–116 轮记录，确认 Email Normalizer、JSON to CSV 和 Timestamp Converter 修复均已提交，本轮未重复处理。
- 复核 TOML to JSON 的数组表行为时发现：合法输入重复声明同名数组表（如 `[[products]]` 后再出现 `[[products]]`）会被 `seenTables` 错误判为冲突，第二个条目无法转换。移除对数组表路径的重复声明拒绝；普通表的重复声明仍按原有规则报错，数组表条目由现有逻辑追加到数组。
- 其它本轮抽查未确认新的可复现问题；共享注册/i18n 文件未改。
- 按要求运行 `npx --no-install tsc --noEmit`；当前工作树未安装 TypeScript compiler，命令提示 “This is not the tsc command you are looking for”；未安装或下载依赖。并运行 `git diff --check`。
- 修改范围仅 `src/app/toml-to-json/codec.ts` 与本审查记录；未启动常驻服务、未部署、未 push。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
