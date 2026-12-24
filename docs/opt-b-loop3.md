# 工具页面视觉与可访问性优化：第 1 轮（lane/fm-opt-b）

日期：2026-12-24

## 本轮审查与修改

- 先回看 `git log` 与 `docs/opt-b-loop2.md`，未重复上一轮已处理的列表转换器、字符串混淆器和电话解析器窄屏布局。
- Basic Auth、Docker run 转 Compose、IBAN 校验器和 IPv6 ULA 生成器的多语言标题栏改为允许换行，并约束语言选择器宽度，避免长本地化标题在窄屏挤压或横向溢出。
- Base64 转换器、URL 编解码器、文本大小写转换器和 JSON 格式化器补齐输入/输出文本区的明确标签关联；文本大小写转换器的结果复制按钮在键盘聚焦时可见并显示焦点环。
- Word Counter 的清空按钮补充显式 `type`、可访问名称和键盘焦点样式，避免语义不明确并提升键盘操作反馈。
- 未改共享注册、i18n 或非工具页面；未改变工具处理逻辑。

## 验证与限制

- `git diff --check`：通过。
- `npx --no-install tsc --noEmit`：未能运行，项目未安装 TypeScript compiler，npx 返回“this is not the tsc command”，未下载或新增依赖。
- 未启动常驻服务、未部署、未 push；改动仅限 `src/app` 工具页面与本文件。
