# Batch 8 第 1 轮对照复核

审查范围：对照 `docs/batch8-plan.md` 检查文本转二进制、文本转 Unicode、NATO 音标字母、ASCII 艺术字和 Emoji 选择器；变更限制在五个工具目录与 `docs/batch8-*.md`，不涉及共享注册文件。

## 本轮发现与修复

- **ASCII 小写输入会错误显示为问号：** 原逻辑对整行调用 `toUpperCase()`，但随后仍遍历原始行字符，导致大小写折叠结果未参与字形查找。现改为仅对 ASCII `a`–`z` 单字符折叠，再查找字形；避免 Unicode 大小写映射扩展成多个字符，其他不支持字符仍显示问号。
- **NATO 映射可能误映射 Unicode 字母：** 原逻辑先对任意字符执行 `toUpperCase()`，再检查是否为单个 ASCII 字母。例如 `ı`（无点小写 i）会转成 `I` 并错误获得 `India`。现要求原字符本身是 ASCII `A`–`Z` 或 `a`–`z` 才映射，非 ASCII 字母继续以 `[unmapped: …]` 明确保留。

## 源码对照

- **文本转二进制：** UTF-8 编码按字节输出 8 位组；解码校验连续/空格分组、字节长度和严格 UTF-8，非法输入清空旧结果并报告错误。空文本结果为空；边界由 textarea 限制。
- **文本转 Unicode：** 按 code point 迭代，拒绝孤立 surrogate，不规范化；控制/格式字符用码位占位显示。示例覆盖中文、补充平面 emoji 和不同组合序列。
- **NATO：** 映射词表及 `Juliett`、`X-ray` 符合计划；非映射字符、空白和标点有显式标记，不会被静默移除。
- **ASCII：** 自有固定 5 行字形，支持集有说明；空格和换行保留，未知字符显示问号，限制字符数和行数，输出是可选择的纯文本。
- **Emoji：** 本地小型集合按类别/关键词过滤；单项和组合选择复制，设有选择数量上限、空结果状态、可访问名称和剪贴板反馈；无持久化。
- 五页的用户可见文案在页面本地提供，不依赖未注册的共享 i18n key；页面未发现网络请求或危险 HTML 渲染。

## 验证与限制

- `npx tsc --noEmit`：通过（修复 NATO 后运行）。
- `git diff --check`：通过。
- 搜索本批工具目录的 `fetch(`、`XMLHttpRequest`、`localStorage`、`sessionStorage`、`dangerouslySetInnerHTML`：无命中。
- 未执行完整 Next 构建或真实浏览器/剪贴板/辅助技术端到端验收；上述结论基于源码对照与静态检查。

## 结论

第 1 轮修复 ASCII 小写字形查找和 NATO 非 ASCII 大小写折叠造成的错误映射。其余功能源码对照未发现需本轮修改的明确问题。共享注册按计划留待后续统一处理。

本轮涉及文件：`src/app/ascii-art-generator/page.tsx`、`src/app/nato-phonetic-alphabet/page.tsx`、本文档。

## 第 3 轮复核

本轮先检查最近提交：上一轮已修复 ASCII 小写字形查找和 NATO 非 ASCII 字母误映射；最近提交又为文本转二进制补充了孤立 surrogate 拒绝逻辑。本轮未重复修改这些已完成部分。

- **ASCII 数字 1 字形边界：** 复核发现数字 `1` 字形左右边界不一致，原字形行宽 3/4 混杂，容易破坏固定字符宽度约定。现改为 5 行均为 3 列的自有字形。
- 复核五个工具目录均具备页面与 layout；各 layout 声明独立 canonical metadata。
- 搜索五个目录中的 `fetch(`、`XMLHttpRequest`、`localStorage`、`sessionStorage`、`dangerouslySetInnerHTML`：无命中。
- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。

本轮未做完整构建或浏览器端到端验证；共享注册仍留待后续批次。本轮文件限于 `src/app/ascii-art-generator/page.tsx` 与本文档。

## 第 1 轮 loop 复核

本轮从最近提交和既有复核记录继续：ASCII 数字 `1` 的字形宽度、孤立 surrogate 拒绝以及此前的 ASCII/NATO 映射修正均已完成，未重复处理。检查计划后确认五个工具页面和 layout 已存在；本轮只修复二进制解码的空文本反馈：之前成功解码空输入时，结果变量虽然正确为空字符串，但 UI 以 truthy 条件隐藏结果，用户无法区分“成功解码为空”与“尚未解码”。现在用独立成功状态显示 `(empty text)`，且重新编辑输入或清空时重置状态。

- `npx tsc --noEmit`：通过（修改前后分别验证）。
- `git diff --check`：通过（修改前后分别验证）。
- 未执行完整构建或真实浏览器/剪贴板/辅助技术端到端测试；未改共享注册文件。

本轮涉及文件：`src/app/text-to-binary/page.tsx`、本文档。

## 第 1 轮 loop 追加复核

从最近提交与上一段复核记录继续，未重复处理已完成的 ASCII `1` 字形、孤立 surrogate 校验、ASCII/NATO 映射及空解码状态修复。本次补充发现并处理两处小边界：

- 二进制解码器实际接受一个或多个 ASCII 空格作为字节组分隔符，但错误提示曾称只能使用单空格，已调整为准确说明“groups 间使用空格”。其他空白字符仍按计划拒绝。
- Emoji 搜索将 `toLocaleLowerCase()` 换成不依赖用户当前语言环境的 `toLowerCase()`，避免特定 locale（例如土耳其语）让英文本地关键词匹配出现不一致。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 未执行完整构建或浏览器端到端测试；未修改共享注册文件。

本轮 loop 累计改动仍限于 `src/app/text-to-binary/page.tsx`、`src/app/emoji-picker/page.tsx` 和本文档。

## 第 2 轮 loop 复核

先检查最近提交与本文件记录：上一轮已完成空二进制解码状态、空格分隔错误提示及 Emoji 搜索 locale 一致性修复。本轮未重复修改这些边界。重新对照 `docs/batch8-plan.md` 和五个页面源码，现有实现覆盖各工具的本地处理、输入/选择限制、错误及剪贴板失败提示、空状态和纯文本输出；未发现需要新增代码修改的明确问题。五个工具均有独立 `page.tsx` 与 `layout.tsx`，本轮没有触碰共享注册文件。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 搜索本批目录中的 `TODO`、`FIXME`、`fetch(`、`XMLHttpRequest`、`localStorage`、`sessionStorage`、`dangerouslySetInnerHTML`：无命中。
- 未执行完整 Next 构建或真实浏览器、剪贴板及辅助技术端到端验收；本轮复核基于源码对照和静态检查。

## 第 3 轮 loop 复核

先检查最近提交和上一轮记录：ASCII `1` 固定宽度、孤立 surrogate 拒绝、二进制空解码状态、分隔提示和 Emoji 搜索 locale 修正均已完成，本轮没有重复改动。继续按计划检查 Unicode 显示和二进制解码边界后，处理两处明确问题：

- **二进制解码误接受首尾空格：** 之前先 `trim()`，因此输入前后空格会被静默忽略，与“空格仅作组间分隔”的规则不符。现在只把精确空字符串视为空解码，二进制输入的首尾空格明确报错；组间一个或多个 ASCII 空格仍可用，非法字符、组宽与严格 UTF-8 校验保持不变。
- **Unicode 行/段分隔符可能直接显示：** U+2028、U+2029 不属于 `Cc`/`Cf`，此前逐项对照表会将它们直接显示，容易破坏行布局。现在一并以码位占位显示，与其他不可打印/格式字符一致。

验证：

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 检查五个本批目录中的 `TODO`、`FIXME`、网络请求、持久化和危险 HTML 模式：无命中。
- 本轮修改文件仅为 `src/app/text-to-binary/page.tsx`、`src/app/text-to-unicode/page.tsx` 和本文档；未改共享注册文件。
- 未执行完整构建或真实浏览器、剪贴板及辅助技术端到端验收。



共享注册与上线仍不在本批范围内。

先核对最近提交 `8f33776`、`ca744ff` 及前序复核记录，确认上一轮已处理二进制解码首尾空格和 Unicode U+2028/U+2029 显示问题。本轮未重复修改这些边界；重新按计划检查五个页面的输入限制、Unicode/二进制转换、可访问反馈、复制失败提示和本地数据处理。未发现新的明确缺陷，因此没有修改工具实现。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 检查五个工具目录中的 `fetch(`、`XMLHttpRequest`、`localStorage`、`sessionStorage`、`dangerouslySetInnerHTML`、`TODO` 和 `FIXME`：无命中。
- 未执行完整 Next 构建或真实浏览器、剪贴板及辅助技术端到端验收。
- 本轮只更新本文档；未改共享注册文件，未部署或启动常驻服务。

## 第 1 轮 loop（本次）

先核对最近提交 `267c313`、`8f33776` 和前序记录，确认上一轮已处理二进制首尾空格、Unicode 行/段分隔符等边界；未重复修改。继续检查 ASCII 纯文本生成边界时发现，空输入此前会渲染为 5 行空白横幅，与空输入应得到空结果的常见预期不一致，也会令复制按钮状态与实际输出不一致。现让空字符串直接返回空结果；显式输入换行的分段行为保持不变。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 本次实现改动限于 `src/app/ascii-art-generator/page.tsx`，另更新本文档；未改共享注册文件。
- 未执行完整构建或真实浏览器、剪贴板及辅助技术端到端验收；未部署、未启动常驻服务。

## 第 3 轮 loop（本次）

先检查最近提交与前序记录：最近实现提交已处理 ASCII 空输入；此前已修复二进制首尾空格、Unicode 行/段分隔符、孤立 surrogate 和 ASCII/NATO 映射边界。本轮重新核对计划与五个页面，没有重复这些修复。继续审查 ASCII 横幅换行处理，发现 Windows CRLF 输入按 `\n` 分行后会把 `\r` 当成不支持字符渲染为 `?`；现统一识别 LF、CRLF 和单独 CR 作为分行符，输出规范为 LF，其他字符规则不变。

- `npx tsc --noEmit`：通过（修改前检查通过；修改后再次验证）。
- `git diff --check`：通过。
- 检查五个工具目录中的网络请求、持久化及危险 HTML 模式：无命中。
- 本轮代码变更仅为 `src/app/ascii-art-generator/page.tsx`；另外更新本文档。未改共享注册文件。
- 未执行完整 Next 构建或真实浏览器、剪贴板及辅助技术端到端验收；未部署、未启动常驻服务。

共享注册与上线仍不在本批范围内。

## 第 1 轮 loop（本次）

先检查最近提交 `c0b65e6`、`230174f` 和前序复核记录，确认 ASCII 空输入及 LF/CRLF/单独 CR 分行已修复，本轮未重复修改这些功能。继续对照计划审查本批工具的本地处理、边界与提示；发现 ASCII 页面结果区的行数仍只按 LF 统计，导致 CRLF 或单独 CR 输入虽然正确生成横幅，但 textarea 高度可能多显示空白行。现使预览行数也按 LF、CRLF 和单独 CR 计算，并补充页面内的浏览器本地处理说明。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 本次代码变更仅限 `src/app/ascii-art-generator/page.tsx`；更新本文档。未改共享注册文件。
- 未执行完整构建或真实浏览器、剪贴板及辅助技术端到端验收；未部署、未启动常驻服务。

## 第 2 轮 loop（本次）

先检查最近提交 `ee61836`、`c0b65e6` 及前序复核记录：ASCII 预览行数现已和 LF、CRLF、单独 CR 分段格式一致，并补有浏览器本地处理说明；本轮未重复修改。重新对照 `docs/batch8-plan.md` 检查五个工具实现，包含 UTF-8 严格解码与 surrogate 边界、Unicode 码点显示、NATO 非 ASCII 字符保留、ASCII 空输入/换行/限制，以及 Emoji 本地搜索、选择上限和复制失败反馈。没有发现新的明确问题，因此没有重复或无必要地改动工具实现。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 检查五个工具目录中的 `TODO`、`FIXME`、网络请求、持久化及危险 HTML 模式：无命中。
- 未执行完整 Next 构建或真实浏览器、剪贴板及辅助技术端到端验收。
- 本轮仅更新本文档；未改共享注册文件，未部署、未启动常驻服务。

共享注册与上线仍不在本批范围内。

## 第 3 轮 loop（本次）

先看最近提交 `d2e30b4`、`ee61836` 与前序复核记录：上一轮已对齐 ASCII 预览在 LF、CRLF、单独 CR 下的行数，并处理相关空输入边界；本轮没有重复修改。继续核对 NATO 的换行行为时发现，输入框可能提供 Windows CRLF 或旧式单独 CR 换行，而拼读逻辑此前只识别 LF，其余换行码会被标记为未映射字符。现将 CRLF 和单独 CR 规范为一个 LF 后再逐字符拼读，使其与常见文本换行等价，同时不影响普通空格、标点和 Unicode 字符的保留策略。

- `npx tsc --noEmit`：通过。
- `git diff --check`：通过。
- 未执行完整构建或真实浏览器、剪贴板及辅助技术端到端验收；未部署、未启动常驻服务。
- 本轮实现变更仅限 `src/app/nato-phonetic-alphabet/page.tsx`；另更新本文档。未改共享注册文件。

## 第 4 轮 loop（本次）

先看最近提交 `a5f4967`、`d2e30b4` 和前序记录：上一轮已将 NATO 的 CRLF/CR 规范为 LF，前两轮已处理 ASCII 预览行数与空输入；本轮未重复这些改动。重新对照计划复核五个工具页面和 layout 后，发现 Emoji 搜索虽支持名称/关键词子串匹配，但多词查询整体匹配会令 `"animal pet"` 等包含多个不同词的查询没有结果。现改为逐个搜索词都须在条目名称或关键词中出现，空查询仍显示当前类别全部项目。

- `npx tsc --noEmit`：通过（本次改动前后均验证）。
- `git diff --check`：通过。
- 检查本批目录中的网络请求、持久化、危险 HTML 和 TODO/FIXME 模式：无命中。
- 本轮代码变更仅限 `src/app/emoji-picker/page.tsx`；另更新本文档。未改共享注册文件。
- 未执行完整构建或真实浏览器、剪贴板及辅助技术端到端验收；未部署、未启动常驻服务。

共享注册与上线仍不在本批范围内。
