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
