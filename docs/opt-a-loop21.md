# 工具站优化复核：第 21 轮

- 先查看最近提交及第 18–20 轮记录，确认 UUID 剪贴板错误、PDF to Images 编码失败/PDF Reorder 下载 URL、JSON Formatter 状态与剪贴板处理，以及 Text Case Converter 剪贴板处理已完成，本轮未重复修改。
- 复核 JWT Decoder 时发现，解码逻辑把任何无法 JSON 解析的 header/payload 都当作普通文本显示，且未严格验证 base64url 字符和段长度。因此，形如合法三段但含非法字符、非 JSON payload 或非对象 claims 的字符串会被误呈现为已解码 JWT。现在严格校验每段 base64url 格式及 header/payload JSON 对象结构；不符合 JWT 结构时统一提示无效 token。仍只做解码展示，不验证签名。
- 抽查 String Obfuscator、ASCII Art Generator、Emoji Picker 和 JSON Compressor；本轮未确认新的可复现问题。
- `git diff --check`：通过。`npx --no-install tsc --noEmit`：失败，当前工作树未安装 TypeScript compiler，提示需安装 `typescript`；未安装或下载依赖。
- 本轮仅修改 `src/app/jwt-decoder/page.tsx` 和本文档；不改共享注册/i18n 文件，不 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
