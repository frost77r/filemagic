# 工具站优化复核：第 11 轮

- 先检查近期提交及第 9、10 轮文档，确认文件哈希竞态、Crontab 步进字段和 JSON/YAML 输入变化时清理旧结果等修复已完成，本轮没有重复修改。
- 复核 Docker run 转 Compose、IPv4 子网计算器、CSV 转 JSON、JSON Diff、正则测试器和 Emoji Picker。发现 Docker 转换器的“加载示例”只更新输入而保留旧输出/错误/提示；现改为加载示例时同步清理这些状态。另发现 `--entrypoint` 的内容会被误判为 JSON 数组并输出成 YAML 序列，可能改变 Docker 的单一可执行程序语义；现将其作为字符串输出。
- IPv4 子网前缀此前通过 `Number()` 接受空白或带符号输入（如空字符串、`+24`），与前缀字段应为无符号十进制整数的约束不符；现增加纯数字校验。其它抽查没有确认新的可复现问题。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令失败并提示需要先安装 `typescript`；未安装或下载依赖。
- 本轮只修改工具页面和本记录；结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
