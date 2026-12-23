# Batch 6 第 1 轮对照验收结论

审查范围：JSON 转 TOML、JSON 转 XML、TOML 转 JSON、XML 格式化、SQL 格式化；对照 `batch6-plan.md` 第 5 节验收要求。工具代码改动仅限上述五个工具目录；本文档记录审查与验证情况。

## 第 1 轮结果

- **JSON 转 TOML：部分通过。** JSON 根对象、键引用、嵌套表、数组和标量序列化已实现；TOML 原生不支持 null，因此页面明确拒绝而非静默转换，符合计划允许的策略。空输入作为 JSON 解析错误报告。转换边界尚未在浏览器交互中逐一验证。
- **JSON 转 XML：通过（源码对照）。** 支持 JSON object、array、标量和 null，根名校验，文本转义及 XML 1.0 字符拒绝；数组为重复 `item` 元素，含 XML 声明。非法 object key 经确定性安全映射；本轮补充检测同一对象键映射到同一 XML 名称时拒绝，避免静默丢失键身份。结果是 textarea 文本，不用 `innerHTML`。
- **TOML 转 JSON：部分通过。** 支持基础值、数组、内联表、注释、键路径、表和数组表；重复键及路径冲突报错。本轮修复了小数尾随点误接受、空输入静默成功、普通对象原型键处理，以及错误接受含单引号的单行 literal string。仍是计划内语法子集，日期/时间以字符串输出。多行字符串、数组表路径和 TOML 1.0 完整符合性仍需要更系统的用例覆盖。
- **XML 格式化：部分通过。** 使用 `DOMParser` 的 XML 模式并拒绝 DOCTYPE；保守处理混合内容。本轮修复了解析后文本中的 `&`/`<` 等字符应重新转义的问题，并保留输入 XML 声明（原实现虽显示声称保留，却会在序列化中丢失声明）。浏览器间 parsererror 表现与实体安全策略尚未做浏览器实测。
- **SQL 格式化：未发现本轮明确可独立确认的新增问题。** 处理为纯文本，不执行或发送；识别字符串、引用标识符、注释和常见关键字。其 tokenizer/formatter 是保守启发式实现，不等同 SQL parser；本轮仅源码抽查，不声称已证明复杂 SQL/未知方言下语义稳定。

## 修复记录

1. `src/app/json-to-xml/codec.ts`：安全映射可能造成 XML 子元素同名（例如键 `a b` 和 `a?b` 都映射为 `a_b`）时，改为明确报错。
2. `src/app/toml-to-json/codec.ts`：修正小数语法不接受 `1.`；拒绝空 TOML；为解析对象采用无原型字典，正确处理 `__proto__` 等合法 TOML 键；修正单引号 literal string 结束/内容验证，并让数组表条目也使用无原型对象。
3. `src/app/xml-formatter/page.tsx`：转义 DOM 文本节点的 XML 特殊字符；混合文本与 markup 不插入空格或换行；保留 XML 声明。

## 验证与限制

- `git diff --check` 对本批五个目录通过。
- 扫描五个工具目录未发现 `fetch`、`XMLHttpRequest`、`localStorage`、`sessionStorage`、`document.cookie`、`innerHTML` 或 `Math.random`。
- TOML parser 定向运行确认 `1.`、`01` 被拒绝，空输入给出明确错误；`__proto__` 输入可按普通 TOML 键输出。
- `npx tsc --noEmit` 未通过，失败均在范围外共享文件 `src/lib/i18n/ko.ts`（1040、1046–1049 行附近）存在语法错误。本轮未修改该共享文件。
- 未完成浏览器交互、完整构建/静态导出、跨浏览器 XML parser 行为或 SQL 方言矩阵测试；故结论只代表源码对照及已列静态/定向验证，不代表端到端验收全部通过。

## 结论

本轮发现并修复了 XML 键名映射冲突、TOML 数值/空输入/对象键/literal string 解析问题，以及 XML 文本转义和声明保留问题。批次目前源码对照部分通过；工程验收受范围外 `ko.ts` 语法错误阻塞，浏览器交互和完整构建仍待验证。

涉及验收标准：`docs/batch6-plan.md` 第 5 节。涉及工具目录：
- `src/app/json-to-toml/`
- `src/app/json-to-xml/`
- `src/app/toml-to-json/`
- `src/app/xml-formatter/`
- `src/app/sql-formatter/`

本文件不包含共享注册变更或端到端验收声明。
