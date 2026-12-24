# Batch 10 第 7 轮 loop 复核

- 先查看 `git log` 与本文：第 6 轮已收紧表达式长度边界，并让键盘监听仅在捕获区聚焦时工作；本轮没有重复这些修复。
- 复查 ETA 本地化时发现，预计完成时间使用浏览器默认语言格式，而不是工具当前选择的界面语言。现按应用 locale 显式映射为 `en-US`、`zh-CN`、`ja-JP`、`ko-KR`、`es-ES`，保持界面语言与日期输出一致。
- `npx tsc --noEmit` 运行失败，仍仅报告既有五个其他页面的非法 Page 导出（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode）；没有 batch10 文件诊断。`git diff --check` 通过，变更范围确认仅含本批 ETA 文件和本文档。
- 本轮只改 ETA 工具和本复核文档；不启动常驻服务、不改共享注册文件、不部署、不 push。结束前按要求 stage 并提交。



- 先核对近期提交与 Batch 9 计划/复核记录；本分支起点为 batch9 合并提交 `6331ffa`，没有已完成的 batch10 工具。已先建立并提交本批计划，然后新增数学表达式计算器、ETA 计算器、秒表、键盘按键码查询及密码强度分析五个独立目录与页面布局 metadata。
- 实现边界：数学表达式使用 tokenizer/递归解析器（无 eval/Function）；ETA 在输入变更时清空旧结果并按已用时间与进度估算；秒表使用 `performance.now()`、timer effect 清理和圈次上限；键盘仅在聚焦区域监听；密码分析为本地启发式且不展示密码结果。页面包含本地多语文案、隐私 badge、错误/状态语义和相关工具组件；没有修改共享注册文件。
- 修正计划中的语言清单以匹配当前项目 locale：英文、简体中文、日语、韩语、西班牙语（繁体中文/法语不属于项目现有 locale）。ETA 开始时间移至客户端 effect 初始化，避免 SSR 不一致；允许总量等于完成量并显示已完成。
- 验证：首次 `npx tsc --noEmit` 因工作树无 node_modules 而误调用 registry 上的 `tsc@2.0.4` shim；安装 package.json 已声明依赖后重跑，`npx tsc --noEmit` 通过。`git diff --check` 通过；五个新目录源码扫描没有网络、持久化、`Math.random`、危险 HTML 注入或动态代码执行 API。`npm run build` 编译成功，但在仓库现存 `src/app/ascii-art-generator/page.tsx` 因 `renderAscii` 非法 Page export 的既有 Next 类型错误处失败。构建生成 `.next/types` 后再次单跑 `npx tsc --noEmit`，也仅报告既有 `ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode` Page 非法导出错误；batch10 文件没有类型错误。未修改这些范围外既有问题。
- 本轮 loop 后续需继续复查边界与可访问性、补充发现后验证；不启动常驻服务、不改共享注册、不 push。按照本轮要求提交所有本批改动。

## 追加复核

- 检查了键盘监听作用域及秒表暂停/计圈边界；暂停与圈次读数现在直接从单调时钟取样，避免显示刷新间隔导致读数落后。
- 再次类型检查受到上述既有 Next 页面导出错误阻塞；batch10 文件无诊断。差异格式检查通过。
- 本轮仅限 docs/batch10 与五个工具目录；未运行浏览器交互测试。

## 本轮提交前状态

- 新增五个工具页面及 layout；计划/复核文档记录范围与验证结果。
- 不包含共享注册文件；不 push、不部署、不启动常驻服务。
- 依用户指示，本轮结束前 stage 并提交所有本批改动。



# Batch 10 第 8 轮 loop 复核

- 先检查 `git log` 和前轮记录：第 7 轮已修正 ETA 日期按界面语言格式化；本轮不重复该修复。
- 复查秒表快速操作边界时发现，圈次按钮的禁用状态依赖异步渲染，连续触发可能在界面更新前排入多个状态更新。现在在 `setLaps` 的函数式更新中再次执行 1,000 圈上限检查，避免状态转移本身越界。
- 复查键盘工具的剪贴板 API 边界时发现，某些浏览器仅缺少 `navigator.clipboard` 时会在调用前抛出同步异常；现在先显式检测 `writeText`，统一显示剪贴板不可用提示，并保留页面中的摘要文本供手动选择。
- `npx tsc --noEmit` 仍失败，仅报告仓库既有五个其他页面的非法 Page 导出问题（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode）；没有 batch10 文件诊断。`git diff --check` 通过。
- 本轮仅改秒表、键盘按键码工具及本文档；未改共享注册文件，未启动常驻服务、未部署、未 push。结束前按要求 stage 并提交。

## 本轮最终校验

- `git diff --check` 通过。源码扫描未发现网络请求、持久化、伪随机、危险 HTML 注入或动态代码执行。
- `npm run build` 的编译阶段成功；全仓构建/类型验证被既有页面非法导出错误拦截，按范围约束未改动。
- `npx tsc --noEmit` 在未生成 `.next/types` 时曾通过；构建生成的全站类型检查随后报告上述既有页面问题。

# Batch 10 第 12 轮 loop 复核

- 开始先查看 `git log` 与上一轮记录：第 11 轮审查未发现新缺陷；本轮未重复既有 ETA、键盘、数学解析器或密码模式修复。
- 检查秒表状态转换发现一个边界：计时器在启动后立即暂停（elapsed 仍为 0）时，界面仍显示“准备就绪”，继续按钮也显示“开始”，虽内部已进入暂停状态。新增独立的 `started` 状态来区分未启动与暂停，确保零时长暂停后状态和按钮语义一致；重置会清除此状态。
- `npx tsc --noEmit` 失败，仍仅报告仓库既有五个其他页面非法 Page 导出错误（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode）；没有 batch10 文件诊断。`git diff --check` 通过。
- 范围仅限秒表工具与本文档；不改共享注册文件，不启动服务、不部署、不 push。按要求在结束前 stage 并提交。

## 本轮提交

- 已执行 `git add -A` 并提交；未 push。


# Batch 10 第 2 轮 loop 复核

- 先查看 `git log`：上一轮实现已提交为 `12badb3`，计划为 `707e849`；本轮没有重复已完成的目录创建或共享注册工作。
- 复审并优化五个页面：数学计算器改为显式逐字符 tokenizer，保留递归下降运算优先级、右结合幂和 `-2^2` 约定，拒绝非法字符、未知函数、除零、无效对数/平方根、tan 奇点及非有限结果；补齐日语文案并统一错误、复制失败和状态提示。
- ETA 增加“完成量/总量”与“完成百分比”二选一模式，严格校验过去开始时间、有限正数、范围和计算溢出；结果包含本地化的完成时间、剩余时长、速率及估算免责声明；输入变更会清空旧结果。
- 秒表补齐五语状态/说明、暂停和圈次的单调时钟取样、显示刷新清理、圈次 1,000 上限及可访问状态；不依赖 interval 回调累加，显示可超过 24 小时。
- 键盘工具只在显式聚焦的 div 上安装/清理 `keydown` 监听，不阻止默认行为；新增 `event.which`、复制摘要、复制失败提示、空状态及五语完整文案。未监听 window/document，也未捕获输入控件内容。
- 密码工具改进 Unicode 码点计数、字符集估算、重复/顺序/常见弱模式提示和五级启发式分级；超长输入只报错不分析，不显示密码、不复制密码、不访问网络或持久化存储。
- `npx tsc --noEmit` 仍被仓库既有 `.next/types` Page 非法导出错误阻塞（`ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode`）；输出中没有 batch10 文件诊断，且未越界修复。`git diff --check` 通过；源码扫描未发现网络、持久化、随机数、动态执行或危险 HTML API。未启动服务、未构建部署、未修改共享注册文件。

## 本轮结束

- 变更范围仅为 `src/app/math-expression-calculator/`、`src/app/eta-calculator/`、`src/app/stopwatch/`、`src/app/keyboard-key-code/`、`src/app/password-strength/` 和 `docs/batch10-review.md`。
- 本轮按要求在结束前 stage 并提交，不 push。

## Batch 10 第 3 轮 loop 复核

- 开始先检查近期提交和本文：第 2 轮已实现五个工具及核心边界处理，不重复新增功能或重做已有修复。
- 发现 ETA 的剩余时长由已用时长与进度推算，但原完成时间从用户输入的开始时间再加已用/剩余时长。当输入的“开始时间”与“已用时长”不完全吻合时，会产生脱离点击计算时刻的完成时间。现改为以计算时刻 `now` 加剩余时长；已用时长仍作为平均速率的输入。
- 本轮 `npx tsc --noEmit` 仍仅被已知的五个其他页面非法导出错误拦截；未报告本批文件诊断。`git diff --check` 通过；五个工具未发现网络、持久化、动态执行或危险 HTML API。前一轮 agent 审查请求被 API 403 拒绝，故本轮按本地代码与计划直接复核。


# Batch 10 第 4 轮 loop 复核

- 先检查近期提交与前轮记录：第 3 轮已把 ETA 的预计完成时间改为从计算时刻加剩余时长；本轮不重复该修复。
- 代码审查发现密码强度分析虽报告顺序模式，却没有将其纳入分级，长的可预测序列可能得到过高评分。现在对命中的序列模式应用字符池四次选择量的熵上限，避免长度线性抬高估值；既有重复/常见模式上限仍继续生效。
- 审查提出 ETA 开始时间与手动输入的已用时长可能矛盾。两者目前分别表示用户输入的任务起点和用于速率估算的已用时长；强行校验相等会误伤暂停/恢复任务场景，本轮没有引入不合理约束。后续若调整，宜重设计输入语义为自动计算已用时长，或明确开始时间是参考字段。
- `npx tsc --noEmit` 运行失败，仅报告仓库既有的五个其他页面非法导出问题（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode）；没有 batch10 诊断。`git diff --check` 通过。仅改密码工具和本文档；不启动服务、不改共享注册、不部署、不 push。
- 按要求在本轮结束前 stage 并提交。


# Batch 10 第 5 轮 loop 复核

- 先查看 `git log` 与前轮记录：第 4 轮已为顺序模式限制密码熵估值，本轮不重复该修复。工作树起始干净。
- 复查 ETA 时发现“已完成量 / 总量”模式的平均速率被错误显示为进度比例/小时（例如完成 1/10、耗时 1 小时显示 0.1），而非实际完成量/小时。已修正为完成量/已用小时；百分比模式则显示百分点/小时，原估算剩余时间公式不变。
- `npx tsc --noEmit` 仍失败于仓库其他页面的既有非法 Page 导出（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode），未发现 batch10 诊断。`git diff --check` 通过。复核未发现本批新的高置信度功能问题；本轮未运行常驻服务或构建，未修改共享注册文件。
- 本轮变更仅为 ETA 工具与本复核文档；按要求在结束前 stage 并提交，不 push、不部署。

# Batch 10 第 6 轮 loop 复核

- 先检查 `git log` 和前轮记录：第 5 轮已修正 ETA 完成量模式的速率单位，本轮不重复该修复；工作树起始干净。
- 复查五个工具的输入边界、状态同步与本地隐私约束。数学表达式输入不再由 HTML `maxLength` 静默截断，超出 256 字符时交由解析器明确报错，符合拒绝越界而不丢失输入的约束。
- 键盘按键码工具的监听现在随聚焦状态安装/清理，并在事件处理时再次确认捕获区域仍是活动元素；失焦后不继续处理按键，仍不监听 `window`/`document`，不阻止默认行为。
- `npx tsc --noEmit` 仍仅报告仓库既有的五个其他页面非法 Page 导出问题（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode），没有 batch10 文件诊断。`git diff --check` 通过；五个工具未发现网络请求、持久化、动态执行或危险 HTML API。未启动常驻服务、未部署、未修改共享注册文件。
## Batch 10 第 9 轮 loop 复核

- 开始先检查 `git log` 和前轮复核：第 8 轮已处理秒表圈次上限与键盘剪贴板 API 检测；本轮不重复已有修复。发现工作树带有未提交的 ETA 与键盘工具改动，先核对其差异并在本轮完成修正。
- ETA 的模式切换仍调用已移除的 `setOutput`，改为清除新的结构化结果状态。键盘工具新增结构化 `KeyInfo` 后，状态类型仍是字符串字典，导致 number/boolean 字段与类型定义不一致；将状态改为 `KeyInfo`，显示和复制继续通过显式本地化行生成。
- `npx tsc --noEmit` 重跑后不再报告任何 batch10 文件错误；仍被仓库既有五个其他页面非法 Page 导出阻塞（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode）。`git diff --check` 通过。
- 本轮只改 ETA、键盘按键码及本文档；未改共享注册文件，未启动常驻服务、未部署、未 push。结束前按要求 stage 并提交。

## 本轮提交前状态

- ETA 模式切换清除结构化结果状态；键盘按键码结果状态采用明确字段类型。
- 验证：batch10 无 TypeScript 诊断；全仓检查仍受既有五个其他页面错误影响。差异格式检查通过。
- 按用户要求 `git add -A` 并提交，不 push。

## Batch 10 第 10 轮 loop 复核

- 先查看 `git log` 与前轮记录：第 9 轮已经修复 ETA 模式切换和键盘结构化结果类型；本轮只处理密码强度分析遗留改动，不重复前轮修复。
- 检查工作区发现密码强度分析变更尚未提交，内容是将重复模式文案扩展至短周期重复，但实现仅在输入长度能被周期长度整除时识别。已移除整除限制，使如 `abababa` 这样的重复周期前缀也受熵上限约束，并更新五语提示。
- `npx tsc --noEmit` 运行失败，输出仍仅为仓库既有五个其他页面非法 Page 导出错误（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode）；没有 batch10 文件诊断。`git diff --check` 通过，差异仅涉及密码强度页面。
- 本轮未启动常驻服务、未改共享注册文件、未部署、未 push。按要求在结束前执行 `git add -A` 并提交。

## Batch 10 第 11 轮 loop 复核

- 开始先检查 `git log`、工作区状态和前轮文档：第 10 轮已将非整除的短周期重复密码纳入熵上限。本轮工作区干净，未重做此前修复。
- 重新逐页审查五个工具的解析/估算边界、时钟与状态转换、聚焦监听生命周期、输入隐私以及五语文案。未发现新的高置信度缺陷，也未找到需要改动的本批代码；未为凑提交而做无效改动。
- `git diff --check` 通过；静态扫描未发现网络请求、持久化、动态代码执行、随机数、危险 HTML 注入或控制台输出。`npx tsc --noEmit` 仍失败于既有五个其他页面的非法 Page 导出错误（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode），没有 batch10 文件诊断。
- 本轮范围仅追加本文档；未改共享注册文件、未启动常驻服务、未部署、未 push。结束前按要求 stage 并提交。

# Batch 10 第 13 轮 loop 复核

- 开始先查看 `git log`、工作树和前轮文档：第 12 轮已修正秒表在零时长暂停时的状态语义；本轮不重复该修复。
- 复查密码重复模式发现两字符及三字符周期恰好重复两次时（例如 `abab`、`abcabc`）不应被遗漏；放宽检测边界后，这类可预测输入会纳入熵上限。复查数学计算器的剪贴板 API 也补充了 `navigator.clipboard.writeText` 能力检测，避免 API 缺失时在调用前异常。
- `npx tsc --noEmit` 仍失败，仅报告仓库既有五个其他页面的非法 Page 导出问题（ascii-art-generator、emoji-picker、nato-phonetic-alphabet、text-to-binary、text-to-unicode）；没有 batch10 文件诊断。`git diff --check` 通过；批内源码未发现网络请求、持久化、动态代码执行、随机数或危险 HTML 注入。
- 本轮仅修改密码强度分析、数学表达式计算器及本文档；未改共享注册文件，未启动常驻服务、未部署、未 push。结束前按要求执行 `git add -A` 并提交。

## Batch 10 第 14 轮 loop 复核

- 开始先查看 `git log`、工作树和前轮文档：第 13 轮已覆盖短周期重复密码的两次完整周期边界及数学计算器剪贴板能力检测；本轮不重复这些修复。
- 重新逐页核对五个工具的输入边界、状态转换、监听生命周期、隐私约束和五语本地文案。数学表达式仍使用显式 tokenizer/递归解析，不含动态执行；ETA 的完成时间以计算时刻为基准；秒表暂停/继续和 1,000 圈上限保持单调时钟语义；键盘监听仅挂在聚焦捕获区；密码输入只在内存中分析且超长输入不评分。未发现新的高置信度缺陷，因此不为凑提交修改工具代码。
- `npx tsc --noEmit` 仍失败，仅报告仓库既有五个其他页面的非法 Page 导出错误（`ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode`）；没有 batch10 文件诊断。`git diff --check` 通过；批内源码扫描未发现网络请求、持久化、动态代码执行、随机数、危险 HTML 注入或控制台输出。
- 本轮仅追加本文档；未改共享注册文件，未启动常驻服务、未部署、未 push。按要求结束前执行 `git add -A` 并提交。

# Batch 10 第 15 轮 loop 复核

- 开始先检查 `git log`、工作树和上一轮记录：第 14 轮已完成五个工具的全面边界、状态、隐私和五语文案复核；本轮不重复此前已处理的密码重复模式、数学剪贴板、秒表零时长暂停等问题。
- 重新核对数学解析器的运算优先级/结合性与非有限结果拒绝、ETA 的进度和时间溢出校验、秒表的单调时钟与圈次上限、键盘监听的聚焦生命周期，以及密码分析的码点限制和本地内存处理。未发现新的高置信度功能缺陷，因此不为凑提交修改工具代码。
- `npx tsc --noEmit` 仍失败，仅报告仓库既有五个其他页面的非法 Page 导出问题（`ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode`）；没有 batch10 文件诊断。`git diff --check` 通过；批内源码扫描未发现网络请求、持久化、动态执行、随机数、危险 HTML 注入或控制台输出。
- 本轮仅追加本文档；未改共享注册文件，未启动常驻服务、未部署、未 push。按要求结束前执行 `git add -A` 并提交。

# Batch 10 第 16 轮 loop 复核

- 开始先检查近期 `git log`、工作树和上一轮记录：第 15 轮已复核五个工具核心边界且仅提交文档；本轮从干净工作树继续，没有重复既有修复。
- 逐页检查表达式 tokenizer/递归优先级、ETA 输入及时间范围、秒表单调时钟/圈次上限、键盘监听聚焦边界、密码 Unicode 长度与模式估算。未发现新的高置信度缺陷；保留已有语义（ETA 的开始时间是独立校验字段、速率基于手动已用时长；密码评分明确是启发式），不作无依据改动。
- `npx tsc --noEmit` 失败，仍仅报告仓库既有五个其他页面的非法 Page 导出错误（`ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode`）；没有 batch10 文件诊断。`git diff --check` 通过；批内源码扫描未发现网络请求、持久化、动态执行、随机数、危险 HTML 注入或控制台输出。
- 本轮仅追加本文档；未改共享注册文件，未启动常驻服务、未部署、未 push。结束前按要求执行 `git add -A` 并提交。

# Batch 10 第 17 轮 loop 复核

- 开始先核对 `git log`、工作树及上一轮记录：第 16 轮已完成五个工具核心边界复核且没有代码修改；本轮工作树干净，不重复此前处理的 ETA 时间基准、密码周期识别、剪贴板能力检测或秒表暂停状态。
- 再检查数学表达式解析器的幂运算/一元符号和输入拒绝、ETA 的正数/进度/时间上限、秒表的单调计时/圈次上限、键盘监听的聚焦范围与密码分析的码点上限/本地处理。未发现新的高置信度功能缺陷，因此不作无依据的工具代码改动。
- `npx tsc --noEmit` 失败，输出仍仅涉及仓库既有五个其他页面的非法 Page 导出（`ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode`）；无 batch10 文件诊断。`git diff --check` 通过；本批源码风险 API 扫描无匹配项。
- 本轮仅追加本文档；未改共享注册文件，未启动常驻服务、未部署、未 push。结束前按要求执行 `git add -A` 并提交。

## Batch 10 第 18 轮 loop 复核

- 先核对 `git log` 与第 17 轮记录：上一轮未发现缺陷且只提交复核文档；本轮沿用该结论，未重复已修复边界。
- 检查秒表圈次展示时发现“圈次时间”实际显示从开始以来的累计时间，“分段”显示圈间差值，标签语义与计划的“每圈时间及与前圈差值”相反。现将圈间差值列为圈次时间、累计时间列为分段，去掉累计时长前容易误解的加号。
- `npx tsc --noEmit` 仍失败，只有既有五个其他页面非法 Page 导出诊断（`ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode`），无 batch10 文件诊断。`git diff --check` 通过；批内源码扫描未发现网络请求、持久化、危险 HTML、动态执行、随机数或控制台输出。
- 本轮范围仅为秒表工具和本文档；未修改共享注册文件、未启动常驻服务、未部署、未 push。按要求结束前执行 `git add -A` 并提交。

## Batch 10 第 19 轮 loop 复核

- 开始先核对 `git log` 与上一轮记录：第 18 轮已修正秒表圈次时间/累计分段标签；本轮不重复该改动。工作树干净。
- 复审五个页面的说明与实现时发现，键盘工具虽然只保存最新一次按键且不发送数据，但文案笼统声称“不保存按键”，可能让用户误以为页面内存状态也不存在。现将五语隐私说明改为准确说明“仅显示本页最近一次按键，不保存或发送”，其余捕获范围、监听生命周期和不拦截默认行为不变。
- `npx tsc --noEmit` 失败，仍仅报告仓库既有五个其他页面非法 Page 导出错误（`ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode`）；没有 batch10 文件诊断。`git diff --check` 通过；本批源码未发现网络请求、持久化、危险 HTML、动态执行、随机数或控制台输出。
- 本轮仅改键盘按键码页面和本文档；未改共享注册文件，未启动常驻服务、未部署、未 push。结束前按要求执行 `git add -A` 并提交。

## Batch 10 第 20 轮 loop 复核

- 先核对 `git log` 与上一轮记录：第 19 轮已修正键盘工具隐私文案；本轮开始时密码工具与本文档已有未提交改动，先检查其具体差异，再继续复核。
- 复核密码分析器隐私说明时发现，页面明确使用 `autoComplete="new-password"`，浏览器仍可能依据自身策略处理/保存密码，原文“仅在页面内存中处理”容易被理解成浏览器不会介入。五语说明现明确限定为本页面不保存或发送，并指出密码管理器行为由浏览器控制；分析算法及输入流不变。
- `npx tsc --noEmit` 失败，仍仅报告仓库既有五个其他页面的非法 Page 导出错误（`ascii-art-generator`、`emoji-picker`、`nato-phonetic-alphabet`、`text-to-binary`、`text-to-unicode`）；没有 batch10 文件诊断。`git diff --check` 通过；本轮只修改密码强度页面与本文档。
- 未改共享注册文件、未启动常驻服务、未部署、未 push。按要求结束前执行 `git add -A` 并提交。
## Cron 工具复核（本轮）

- 回看近期提交与 JWT 第 1、2 轮记录后，另审查已有 Cron 表达式工具。发现生成模式输入非法字段时仍显示旧表达式/描述，解析模式输入非法表达式时也继续显示前一个有效结果，可能造成错误输入与看似有效输出并存。
- 生成模式编辑字段时清除错误并按当前字段显示表达式；非法解析时隐藏上次成功结果；切回生成模式则从当前字段重建输出。表达式字段校验另拒绝重复斜线（如 `*/5/2`），避免忽略多余语法。
- `npx tsc --noEmit` 与 `git diff --check` 通过；未修改共享注册/i18n、未启动服务、未部署、未 push。
