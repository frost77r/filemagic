# 第 3 路第 9 轮：Base64 转换器边界与 UTF-8 处理

- 回看近期提交及 `docs/opt-c-loop21.md`：上一轮完善文件哈希校验器并发与摘要长度；本轮继续审查尚未在近期提交中处理的 Base64 转换器。
- 使用 `TextEncoder`/`TextDecoder` 按 UTF-8 字节进行编码和解码，替代已废弃且可能产生 URI 异常的 `escape`/`unescape` 路径；解码启用 fatal 模式，拒绝无效 UTF-8。
- 对 Base64 解码输入做字符集、补位、长度和空白规范校验，并允许常见 ASCII 空白分隔符；避免浏览器 `atob` 对部分非法输入宽松接受。
- 增加 1,000,000 字符输入上限和 textarea `maxLength`，编码时分块构造二进制字符串，避免大文本一次性展开导致调用栈或内存异常。
- 未改共享注册/i18n文件，未启动常驻服务、部署或 push。运行 `npx tsc --noEmit` 通过。

Co-Authored-By: Claude Code <noreply@anthropic.com>
