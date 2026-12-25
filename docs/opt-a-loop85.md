# 工具站优化复核：继续审查（第 85 轮）

- 开始前查看最近提交及第 81–84 轮记录，避开已修复的图片转换、TOML 字面控制字符、PDF 重排导出竞态；本轮继续检查 CSV→JSON、JSON↔YAML、密码生成及 PDF 合并等工具的解析边界、随机性、文件处理和失败状态。
- 延续本轮工作树中图片转 PDF 的修复：当浏览器未提供 MIME 类型时，根据 `.jpg`/`.jpeg`、`.png`、`.webp` 扩展名选择对应解码流程，避免此类合法图片被错误按 JPEG 解码。该改动位于 `src/app/images-to-pdf/page.tsx`。
- 对上述工具页面进行静态抽查，未确认其他高置信、适合在限定范围内修复的问题；结论仅覆盖本轮抽样，不代表所有工具已穷尽审查。共享注册/i18n 文件不在修改范围内。
- `git diff --check` 通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树缺少 TypeScript compiler，命令提示需先安装 TypeScript；未安装或下载依赖，因此类型验证未完成。
- 本轮仅修改 `src/app/images-to-pdf/page.tsx` 和本文档；不 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
