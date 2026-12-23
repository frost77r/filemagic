# Batch 6 第 3 轮对照验收结论

审查范围：JSON 转 TOML、JSON 转 XML、TOML 转 JSON、XML 格式化、SQL 格式化；逐项对照 `batch6-plan.md` 第 5 节。仅修改本批工具目录和本文档；保留工作区已有的 sitemap、i18n、tools-config 改动，不纳入本批提交。

## 第 3 轮结果

- **JSON 转 TOML：源码对照通过。** 仅接受 object 根；null 和非有限数字显式拒绝；键转义、字符串序列化和对象/数组策略可读。未做真实浏览器静态导出/交互验收。
- **JSON 转 XML：源码对照通过。** 支持 JSON 计划内类型与根值包裹；根元素校验、XML 1.0 字符检查、文本转义和数组重复 `item` 策略均存在；对象键映射碰撞时明确报错，输出经 textarea 展示。未做浏览器 XML parser 跨浏览器实测。
- **TOML 转 JSON：源码对照部分通过。** 本轮定向确认解析器按计划处理基础值、表和数组表；完整 TOML 1.0 语法仍未覆盖，按计划的常见子集定位。日期/时间输出为可读字符串。
- **XML 格式化：源码对照部分通过。** XML 模式解析、DOCTYPE 拒绝、属性/文本重新转义、混合内容不插入格式空白、声明/注释/CDATA/PI 序列化逻辑存在。未验证不同浏览器的 parsererror 表现，也未进行实体安全浏览器测试。
- **SQL 格式化：修复一项可确认的排版错误。** 原格式器在 `DELETE FROM` 双关键字分支执行时，`DELETE` 同时被单关键字分支提前 flush，导致输出重复/错误排版。本轮移除 `DELETE` 单关键字拆分，保留 `DELETE FROM` 组合换行。实现仍是启发式 tokenization，不是完整 SQL lexer/parser；未对复杂方言、存储过程或模板语法做语义保证。

## 本轮修复

1. `src/app/sql-formatter/page.tsx`：将 `DELETE` 从单关键字换行集合移除，避免 `DELETE FROM` 的双关键字分支无法识别完整语句头。

## 验证与限制

- `npx tsc --noEmit`：此前一次运行通过；最终复跑时因 `.next/types/**/*.ts` 中大量生成类型文件缺失而失败（TS6053），不是工具源码诊断。需要在正常 Next 生成类型后复验。
- `git diff --check`：通过。
- ESLint 未能运行：仓库没有 ESLint 配置；未为此新增全局配置。
- 未完成浏览器交互、完整 Next build/静态导出、跨浏览器 XML parser 与 SQL 方言矩阵测试。因此本结论是源码对照和类型/差异检查结果，不代表所有端到端验收均已通过。
- 安全/隐私结论基于代码检查；未通过浏览器开发者工具进行网络请求观测。

## 总结

第 3 轮修复 SQL 的 `DELETE FROM` 关键字处理缺陷。其余四项未发现需要在本轮修改的确定性缺陷。整体源码对照基本符合计划，但浏览器与完整构建验收仍未完成。

涉及验收标准：`docs/batch6-plan.md` 第 5 节。涉及工具目录：
- `src/app/json-to-toml/`
- `src/app/json-to-xml/`
- `src/app/toml-to-json/`
- `src/app/xml-formatter/`
- `src/app/sql-formatter/`
