# 第 3 路第 14 轮：XML 格式化器输入边界

- 回看最近提交与 `docs/opt-c-loop13.md`：上一轮已处理 YAML 查看器结果与输入状态；JSON/YAML 等转换器的边界不能替代 XML 格式化器自身输入保护。
- XML 格式化器原先没有输入长度上限。超大文本会同步交给浏览器 XML 解析器并递归序列化，可能导致页面长时间卡顿或内存压力。本轮在解析前拒绝超过 200,000 个字符的输入。
- 仅修改 `src/app/xml-formatter/page.tsx` 及本记录；没有改共享注册/i18n，没有启动常驻服务、部署或 push。
- 本轮执行 `npx tsc --noEmit` 和 `git diff --check`，结果见交付说明；按要求暂存并创建中文提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
