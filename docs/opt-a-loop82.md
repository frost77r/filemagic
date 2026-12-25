# 工具站优化复核：继续审查（第 82 轮）

- 开始前查看最近提交与第 78–81 轮记录，避开刚修复的图片转换/EXIF ZIP 命名问题及已抽查范围。本轮检查 TOML 解析器、JSON/TOML 转换、XML 格式化、Markdown 预览、Docker run 转 Compose、秒表、PDF 页面操作和表格转换等工具页面的输入边界与失败状态。
- 修复 TOML 转 JSON 对多行字面字符串控制字符校验不完整的问题：此前会把 TOML 不允许的控制码当普通字符串输出。现在拒绝非法控制码，同时保留 TOML 允许的制表符和换行；单行字面字符串也补上相应控制字符检查。
- 其余本轮抽查未确认新的高置信、适合在限定范围内修复的问题。结论仅覆盖本轮静态抽样，不代表所有工具已穷尽审查。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但工作树未安装 TypeScript compiler，命令提示需先安装 TypeScript；未安装或下载依赖，类型验证未完成。
- 本轮修改 `src/app/toml-to-json/codec.ts` 和本文档；未改共享注册/i18n 文件，不 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
