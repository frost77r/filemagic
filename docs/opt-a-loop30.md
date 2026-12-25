# 工具站优化复核：第 30 轮

- 开始先核对近期 `git log` 与第 27–29 轮记录，确认 DOCX 预览、转换反馈、CSV/PDF 本地处理及 URL 凭据隐藏等既有修复已完成，未重复这些改动。
- 复核 ETA Calculator 时发现，输入的开始时间只用于校验，预计完成时间却以点击“计算”时刻加剩余时间计算；当开始时间早于当前时间且用户填写的已用时长与实际等待时间不同，结果会忽略明确输入的开始时间。现按开始时间加“已用时长 + 剩余时长”计算完成时间，使结果与表单含义一致。
- 复核 IBAN Validator 时发现，规范化只移除普通空格，用户从换行或其他空白格式粘贴 IBAN 时会被误判为格式无效。现移除所有 Unicode 空白字符后再校验。
- 复核 Image Compressor 时发现，压缩结果体积可能因图片格式/编码而变大，但成功提示仍固定写“Reduced by”，会给出相反的事实描述。现根据实际比例显示减少或增加，并将标签改为中性的 Output。
- `git diff --check`：通过。按要求运行 `npx --no-install tsc --noEmit`，但当前工作树未安装 TypeScript compiler，命令提示需先安装 `typescript` 后失败；未安装或下载依赖。
- 本轮仅修改 `src/app/eta-calculator/page.tsx`、`src/app/iban-validator/page.tsx`、`src/app/image-compressor/page.tsx` 和本文档；未改共享注册/i18n 文件，未 push、部署或启动常驻服务。结束前执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
