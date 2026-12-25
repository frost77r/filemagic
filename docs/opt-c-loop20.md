# 第 3 路第 7 轮：JSON 格式化器输入边界

- 查看近期提交及 `docs/opt-c-loop19.md`：上一轮完善 URL 编解码器输入上限与复制反馈；本轮改进独立的 JSON 格式化器，避免重复。
- 为 JSON 格式/压缩/校验统一加入空输入与 1,000,000 字符限制；textarea 用 `maxLength` 阻止超长粘贴继续扩大输入，格式化与压缩结果也进行长度检查。
- JSON 文件上传在读取前检查文件大小，并在读取后检查字符数，避免非 ASCII 文件因字节/字符差异绕过限制。
- 下载动作增加同样的长度防护，避免输入状态异常时仍生成超限文件。
- 未改共享注册/i18n；`npx tsc --noEmit` 通过，无输出。未启动服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>
