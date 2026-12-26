# 第 3 路第 140 轮：HTML 实体转换器 Unicode 边界与反馈

- 回看最近提交和 `docs/opt-c-loop139.md`：上一轮修正 RGB 小数通道，本轮处理 HTML 实体转换器的 Unicode 输入边界和复制反馈生命周期。
- 编码时显式拒绝孤立 UTF-16 surrogate，避免 `codePointAt` 将无效码元悄悄输出成数值实体；转换结果采用安全捕获并提示错误，不让输入触发渲染异常。
- 复制反馈现在通过请求序号防止过期异步结果覆盖，并在输入/模式变化后失效；成功反馈短暂显示后自动清除，组件卸载时清理定时器。
- 未修改共享注册/i18n 文件，未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
