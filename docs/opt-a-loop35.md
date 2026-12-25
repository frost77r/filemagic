# 工具站优化复核：第 35 轮

- 先核对最近提交与第 34 轮记录，确认 Markdown Preview、Text Case Converter、MAC Address Generator 及近期 JSON to XML 修复已完成，避免重复修改；本轮继续检查 JSON to TOML、Random Port Generator 和 MAC 地址生成器的状态/随机性边界。
- JSON to TOML 原先直接 `JSON.parse`，超出 JavaScript 精确表示范围的整数或小数会被静默舍入后写入 TOML（例如 `9007199254740993`、`0.10000000000000001`）；现复用数字 token 的精确往返检查，拒绝会改变数值的输入，并在输入变化或重新转换时清除过期输出与复制提示。
- Random Port Generator 仅依赖 `crypto.getRandomValues()`，却额外要求 `isSecureContext === true`；浏览器在可提供随机 API 的非安全上下文中会无故拒绝生成。现仅检查实际随机 API 是否可用，保持无随机源时的明确错误。
- MAC Address Generator 的本轮复核确认格式切换会即时按当前格式渲染已有字节；切换“本地管理单播”选项后旧地址仍可能被当作新选项结果显示，现清空旧结果和相关状态，要求用户按新选项重新生成。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树未安装 TypeScript compiler，命令失败并提示需先安装 `typescript`；未安装或下载依赖。
- 本轮仅修改 `src/app/json-to-toml/codec.ts`、`src/app/json-to-toml/page.tsx`、`src/app/random-port-generator/page.tsx`、`src/app/mac-address-generator/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
