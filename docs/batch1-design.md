# Batch 1 工具设计

> 阶段：设计提案（仅文档，不包含实现）  
> 范围：二维码生成器（含 Wi-Fi）、文件哈希校验、密码/Token 生成器、JWT 解析器、Crontab 生成/解析  
> 总原则：独立工具页、纯浏览器本地处理、无账号、无后端 API。

## 1. 现有结构盘点

### 路由与页面

- 项目使用 Next.js App Router，工具采用无语言前缀的独立路由：`src/app/<slug>/page.tsx` 与 `src/app/<slug>/layout.tsx`。当前约有 30 个工具页面，另有首页、内容和政策页。
- 工具 `page.tsx` 通常是带 `"use client"` 的交互页面；对应 `layout.tsx` 保持服务端渲染，声明静态 metadata 并输出 `SchemaOrg` 面包屑、WebApplication 信息及 FAQ。
- 工具页面使用共享组件，如 `PrivacyBadge`、`RelatedTools`、`FileUpload`；视觉基调是 Tailwind、浅/深色模式和 lucide-react 图标。新工具应复用既有模式，不引入全新框架或共享大而全的工具运行时。
- `next.config.mjs` 启用 `output: "export"` 和 `trailingSlash: true`。新增路由必须能静态导出；不可依赖服务端运行时、API route、动态服务端状态或请求时生成内容。

### 国际化

- locale 为 `en`、`zh`、`ja`、`ko`、`es`，定义在 `src/lib/i18n/context.tsx`。用户选择保存在 localStorage 与 `filemagic-locale` cookie；路由本身不带 locale 前缀。
- 文案字典在 `src/lib/i18n/{en,zh,ja,ko,es}.ts`；前端通过 `useI18n()` 的 `t("...key...")` 和 `dict()` 读取。增加工具时应在五份字典中补齐同结构的工具标题、描述、控件、验证/错误、结果、FAQ 以及首页卡片文案，不能仅依赖英文 fallback。
- 搜索首页工具文案来自字典，新增工具必须配置首页名称和描述，便于搜索命中。

### 首页入口与目录

- `src/app/page.tsx` 内部维护首页分类与工具卡片；`src/lib/tools-config.tsx` 也维护了一份工具分类配置。新增入口需要同步核对这两处，避免首页卡片与复用配置不一致。
- 当前分类为 PDF、图片、文档/数据、文本/实用工具。五个新工具适合放入新增的「开发者工具」分类（或明确扩展现有 utility 分类）；推荐新增分类，避免 JWT、Crontab 等开发用途继续挤入通用文本工具。
- 首页还从带 `popular` 标记的卡片生成热门快捷入口。只有在确有推广需要时才标热门，避免无意改变首页优先级。

### SEO 与可发现性

- 每个工具 layout 通过 `getStaticMetadata(titleKey, descKey, path)` 生成英文静态标题/描述、canonical、Open Graph 与 Twitter metadata；工具 FAQ 通过 `getStaticFaqs(toolKey)` 从英文字典读取，再由 `SchemaOrg` 输出结构化数据。
- `src/app/sitemap.ts` 显式维护静态工具路由，新增页需登记规范路径。静态导出下 metadata 与 sitemap 都应不依赖客户端状态。
- `src/app/layout.tsx` 提供全站默认 metadata、导航、页脚、`I18nProvider`；首页卡片是主要发现入口。批次实现时检查 Navbar/Footer 是否有固定工具链接需要更新，但不必为了新工具改全站导航结构。

## 2. 共通产品与技术约束

1. **本地处理**：计算、解析、生成和预览均在浏览器中完成；不发起包含用户输入、文件字节、密钥或 token 的网络请求。避免第三方 API、远程生成服务和遥测记录输入内容。站点现有 Google Analytics 属于全局配置，不应让新工具向其附加输入内容。
2. **独立性**：各路由自行持有工具状态和 UI；只抽取确有重复且稳定的轻量 UI（如复制按钮）时才考虑共享组件。新工具的核心算法保持可测试、无 DOM 依赖的纯函数模块，浏览器 API 调用留在客户端边界。
3. **客户端兼容**：随机数使用 `crypto.getRandomValues()`，文件摘要使用 `crypto.subtle.digest()`；对安全上下文要求（HTTPS/localhost）、算法支持和浏览器不支持给出清晰状态，不静默降级到不安全实现。
4. **错误与可访问性**：空输入、格式无效、超范围和不支持状态需有可读错误；控件有 label，结果可键盘操作并提供复制/下载反馈。大文本或文件的 UI 应避免卡住主线程；说明浏览器内存限制。
5. **隐私诚实说明**：页面显示 `PrivacyBadge` 的本地处理状态；FAQ 明确不会上传输入。对 JWT 页面注明“只解码，不验证签名/真实性”，对密码生成说明不可恢复且应自行安全保存。
6. **SEO**：每个工具设唯一 slug、英文 SEO 标题/描述、FAQ；canonical 不含末尾斜杠（与 `getStaticMetadata` 当前行为一致），sitemap 路径与卡片 href 使用相同 slug。

## 3. 工具规格

### 3.1 二维码生成器（含 Wi-Fi）

- **建议路由**：`/qr-code-generator`
- **用途**：从纯文本/URL 或 Wi-Fi 信息生成可扫描 QR 码，并下载本地图片。
- **交互**：提供「文本/URL」与「Wi-Fi」模式；Wi-Fi 表单字段为 SSID、认证类型（WPA/WPA2、WEP、无密码）、密码、隐藏网络。生成预览后可调尺寸、前景/背景色、纠错级别，并下载 PNG；可复制原始内容。输入更新后重算预览，避免过度频繁计算。
- **格式规则**：Wi-Fi 编码按常见 `WIFI:T:<type>;S:<ssid>;P:<password>;H:<true|false>;;` 形式生成；对 `\`、`;`、`,`、`:`、`"` 等需转义的字段逐项转义。无密码时不得输出虚构密码；提示不同扫描器对隐藏网络和安全类型支持可能不同。
- **实现边界**：选用维护良好、支持浏览器和静态打包的 QR 编码库，在客户端生成 SVG/Canvas/PNG；不得将文本提交远端。实施前确认库的 license、tree-shaking、静态导出兼容性与体积，不要为此引入服务端依赖。
- **测试重点**：普通文本、Unicode、URL；Wi-Fi 特殊字符转义；开放网络/隐藏网络；非法颜色或尺寸；下载文件与屏幕预览一致。

### 3.2 文件哈希校验

- **建议路由**：`/file-hash-checker`
- **用途**：计算本地文件摘要，或将摘要与用户提供的期望值比较。
- **交互**：支持文件选择/拖放；算法提供 SHA-256、SHA-384、SHA-512，默认 SHA-256。显示文件名、大小、算法和十六进制摘要；允许输入期望摘要并显示匹配/不匹配。支持复制摘要。首版不做目录递归或多文件批量。
- **实现**：读取 `File` 为 `ArrayBuffer` 后调用 Web Crypto `crypto.subtle.digest()`；不上传文件。说明 Web Crypto 需要安全上下文。首版限定合理文件体积（建议 100 MiB，可按设备表现调整）并提示整文件载入内存；如后续需要超大文件，再设计增量哈希方案和 vetted JS/WASM 库，不能把整文件分块分别 hash 后拼接并称作文件 SHA。
- **比较规则**：去除首尾空白、允许十六进制大小写不敏感；拒绝长度/字符不合法输入。摘要不是来源真实性证明，匹配只表示当前字节序列摘要相同；不要承诺抗碰撞绝对保证。
- **测试重点**：已知测试向量（空文件与短文本）、不同算法、重复选择、错误摘要、取消/切换文件和不支持 Web Crypto 的提示。

### 3.3 密码 / Token 生成器

- **建议路由**：`/password-generator`
- **用途**：本地生成随机密码与随机 token，供用户复制。
- **交互**：密码模式可设置长度（建议 8–128）、大小写字母、数字、符号，并显示字符集/熵估计与批量生成数量（默认 1，限制上限例如 20）。Token 模式提供随机字节长度并输出 hex 或 Base64URL；区分随机 opaque token 和 JWT，避免误称其为可验证 JWT。可以逐项复制或复制列表，不持久化输入/结果。
- **安全生成**：只用 `crypto.getRandomValues()`。为避免 `% alphabet.length` 的 modulo bias，使用 rejection sampling；若用户勾选多个字符类别，可确保至少出现每个类别，再以安全 Fisher–Yates 洗牌。没有可用字符集时禁用生成；长度上限及类别组合需校验。
- **安全提示**：不把结果写入 URL、localStorage、日志或分析事件；关闭/刷新页面后不承诺恢复。熵说明以实际字符集和长度估算，并标明是假设均匀随机的理论值，不替代密码管理器或服务端策略。
- **测试重点**：长度边界、类别组合及覆盖、特殊字符、Base64URL 格式、随机 API 不可用的提示；采用可注入随机源测试算法正确性，但生产默认必须是 Web Crypto。

### 3.4 JWT 解析器

- **建议路由**：`/jwt-decoder`
- **用途**：仅在浏览器本地拆解 JWT/JWS 的 header、payload 与签名段，便于调试。
- **交互**：粘贴 token 后解析三段结构；显示解码后的 JSON（若非 JSON，则显示可读文本/字节错误），并将 `exp`、`nbf`、`iat` 作为 Unix 秒转换成日期提示。给出清晰的复制/清空操作与过期时间提示。
- **安全边界**：纯解码**不验证签名**、issuer、audience 或权限，也不能证明 token 可信。不得把 token 提交到网络，不得调用任何密钥服务。页面标题/说明与 UI 均应强调“Decode only / 未验证”。默认不把完整 token 回显到日志或 analytics。对无效 Base64URL、段数错误、非法 UTF-8、过大输入做明确错误处理；避免把 payload 字段当作可信 HTML 渲染。
- **范围**：首版支持常见三段 compact JWS；明确不支持/不验证加密 JWT（JWE）与 detached/非 compact 格式。若 header 声明算法，仅展示其文字，不据此执行算法。
- **测试重点**：有效 JSON token、非 JSON payload、padding/Unicode、截断段、恶意超长输入；日期 claim 缺失/非法及秒/毫秒单位边界。

### 3.5 Crontab 生成 / 解析

- **建议路由**：`/crontab-generator`
- **用途**：以表单生成标准五字段 cron 表达式，或解析表达式并提供可读说明。
- **交互**：生成模式支持分钟、小时、日、月、星期的常见选择（每单位、固定值、步长/范围可按首版实际 UI 收敛），即时输出表达式与字段解释；解析模式输入表达式、分字段显示说明和验证错误。提供复制按钮和常用示例。
- **解析规格**：首版明确支持五字段 POSIX 风格表达式以及 `*`、整数、范围 `a-b`、步进 `*/n` 与 `a-b/n`、列表 `a,b` 的受控子集；验证字段数、范围、步长、列表空项。不要宣称支持不同调度器扩展（如 Quartz 的秒/年/`?`/`L`）或平台特定语义。星期日 0/7 的处理需显式说明并统一规范化策略。
- **语义提示**：日（DOM）与星期（DOW）同时受限时，不同 cron 实现对 OR/AND 语义有差异；UI 应警告并按 POSIX 常见规则解释，避免误报下一次运行时间。首版不承诺算出精确下一次执行时间，除非后续明确时区、DST 和实现语义。
- **安全边界**：仅生成/解释字符串，不执行命令、不写入系统 crontab、不接触服务器。粘贴的命令按纯文本展示并转义。
- **测试重点**：合法常用表达式、列表/范围/步长组合、越界与非法步长、错误字段数、星期别名策略、DOM/DOW 语义提示。

## 4. 路由与目录清单（实施阶段）

| 工具 | 路由 slug | 首页分类 | 本地 API / 库方向 |
|---|---|---|---|
| 二维码生成器 | `qr-code-generator` | 开发者工具 | 浏览器端 QR 编码器；先核验依赖再决定 |
| 文件哈希校验 | `file-hash-checker` | 开发者工具 | Web Crypto `subtle.digest` |
| 密码 / Token 生成器 | `password-generator` | 开发者工具 | Web Crypto `getRandomValues` |
| JWT 解析器 | `jwt-decoder` | 开发者工具 | 原生 Base64URL 解码 + `TextDecoder`/JSON |
| Crontab 生成 / 解析 | `crontab-generator` | 开发者工具 | 自有受限语法解析器，无执行器 |

对应实施变更应包含：

- 新建每个工具的 `page.tsx` 与 `layout.tsx`；如需算法模块，放在独立、可测的 `src/lib` 文件中。
- `src/lib/i18n/{en,zh,ja,ko,es}.ts` 中的完整文案键；英文键作为静态 SEO 与 FAQ 来源。
- `src/app/page.tsx` 与 `src/lib/tools-config.tsx` 的卡片/分类同步更新，并确认首页搜索与相关工具链接。
- `src/app/sitemap.ts` 加入五条规范路由；检查 Navbar/Footer 是否存在需要同步的显式链接。
- 依赖变更（仅二维码生成器可能需要）需确认浏览器构建、许可与 lockfile；其余四项优先使用标准 Web API 或小型独立解析代码。
- 为算法边界和隐私行为补充测试；至少运行项目 build，确认 Next 静态导出成功。

## 5. 验收标准

- 五个工具均可经首页搜索和卡片访问，静态导出路由、metadata、FAQ schema 与 sitemap 一致。
- 所有界面在五种语言下有对应文案，不出现 key 字符串或大段英文 fallback。
- 离线输入检查确认文件、密码/token、JWT 与 cron 内容不通过工具逻辑发出网络请求；二维码生成也在客户端完成。
- 清晰区分“本地生成/解码”与“服务端验证/执行”：JWT 不验签，cron 不执行，文件摘要不验证发布者身份。
- 输入边界、失败状态、复制/下载、键盘操作与深色模式均覆盖；依赖体积可接受且符合许可要求。

---

本文件只记录设计，不包含功能实现、部署或远程仓库操作。
