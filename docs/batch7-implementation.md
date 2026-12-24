# Batch 7 实施记录

## 本轮完成

本轮基于 `e5c5abe` 的已实现内容继续做边界复核，没有重做已完成工具。URL 解析器现在只要 URL 含 username 或 password 就隐藏原始输入并显示凭据提醒，避免仅有 username 时绕过敏感信息保护；User-Agent 解析器补充 Chrome、Edge、Firefox、Safari（macOS/iPhone）及 Android 示例选择器，覆盖计划要求的常见平台示例。本轮进一步修正 UA 引擎线索：Chromium 系品牌显示 Blink、Firefox 显示 Gecko、Safari（含 iOS 浏览器）显示 WebKit；非主流或不完整 UA 不把通用 AppleWebKit token 误判为明确引擎。其余工具和此前完成项保持不变。

## 验证

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 未启动服务；未运行 Next.js 构建或浏览器端到端测试。
- 变更范围：URL、User-Agent 工具目录及本实施记录；无共享文件改动。

## 第 1 轮复核

复核已完成工具及最近三次边界修复后，调整 IPv4 反向转换的十进制校验：计划要求接受合法的 32 位无符号整数，并未规定禁止十进制输入中的前导零；现在允许 ASCII 数字串（最多 10 位）后按数值范围校验，同时仍拒绝符号、小数、科学记数法及越界值。此前完成的 URL 凭据遮蔽、UA 示例与引擎判断均保留，未重做。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 变更范围：IPv4 转换器及本实施记录；无共享注册/i18n 文件改动。

## 第 2 轮复核

继续按计划验收五个工具，没有修改共享注册或 i18n 文件。HTTP 状态码查询和 MIME 类型查询补充明确的本地示例载入入口，方便快速验证 `404` 和 `application/json` 查询；IPv4 清空输入时不再显示误导性的空值错误；User-Agent 空输入时显示可读的操作提示。以上交互仍只更新页面内存，不会发出网络请求或持久化输入。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 未启动服务；未运行 Next.js 构建或浏览器端到端测试。
- 变更范围：HTTP 状态码、MIME 类型、IPv4、User-Agent 工具目录及本实施记录；无共享文件改动。

## 第 3 轮复核

继续完成空状态与操作路径验收：URL 解析器在空输入时补充明确提示，指引粘贴绝对 URL 或载入示例；保留 URL 凭据保护及已有字段/重复参数处理。本轮没有改动共享注册/i18n 文件，也没有重复修改此前完成的工具逻辑。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 未启动服务；未运行 Next.js 构建或浏览器端到端测试。
- 变更范围：HTTP 状态码、MIME 类型、IPv4、User-Agent、URL 工具目录及本实施记录；无共享文件改动。

- 状态码和 MIME 表均为人工整理的常见子集，不代表完整注册表或实际服务器行为。
- UA 解析为有限本地启发式规则；URL 仅由标准 URL API 解析，不打开或请求目标；IPv4 转换按网络字节序进行，不作网络属性判断。
- 路由注册及五语言翻译仍待后续统一注册阶段。

本记录对应 `docs/batch7-plan.md`。
