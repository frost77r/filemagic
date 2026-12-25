# 工具站优化复核：第 32 轮

- 先核对近期 `git log` 与第 30–31 轮记录，确认 ETA Calculator、IBAN Validator、Image Compressor、DOCX 预览及 Timestamp Converter 的既有修复已完成，未重复这些改动。
- 复核 Timestamp Converter 的日期转时间戳路径时发现，代码引用了不存在的 `second` 变量；点击转换会直接抛出 `ReferenceError`，因此所有日期输入都无法转换。现统一使用解析出的 `secondNumber` 并用于设置和回读校验秒数。
- 复核 JWT Decoder 时发现，非法但有限范围外的 `exp` 数字会构造为 `Invalid Date`，随后直接调用 `.getTime()` 可能让页面渲染崩溃。现先验证时间戳有限且日期有效，再进行过期判断。
- 复核 Image Converter 多选下载时发现，同名文件（例如从不同目录选择两个 `photo.png`）会被 ZIP 以相同路径写入，后写文件覆盖前写文件，导致用户静默丢失转换结果。现为重复基础名追加 `_2`、`_3` 等唯一文件名。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令提示需先安装 `typescript` 后失败；未安装或下载依赖。
- 本轮仅修改 `src/app/timestamp-converter/page.tsx`、`src/app/jwt-decoder/page.tsx`、`src/app/image-converter/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
