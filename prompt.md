请为 FileMagic 新增一个纯前端颜色工具页面，名称为 Color Code Converter。

新增页面：
src/app/color-converter/page.tsx

路径：
/color-converter

工具归类：
Utility Tools 或新增 Color Tools。请先加入首页 Utility Tools 区域。

功能要求：
1. 只用前端实现，不要服务器，不要 API route。
2. 不要添加广告代码。
3. 不要修改 public/ads.txt。
4. 使用 React state 和 TypeScript。
5. 页面风格保持当前 FileMagic 的 Tailwind 风格。

核心功能：
1. 支持输入颜色代码：
- HEX: #3498db, 3498db, #fff, #ffffff, #ffffff80
- RGB: rgb(52, 152, 219)
- RGBA: rgba(52, 152, 219, 0.8)
- HSL: hsl(204, 70%, 53%)
- HSLA: hsla(204, 70%, 53%, 0.8)
- CSS color names: red, blue, black, white, transparent

2. 自动解析输入颜色。
如果格式错误，显示友好错误提示：
Invalid color format. Try #3498db, rgb(52, 152, 219), or hsl(204, 70%, 53%).

3. 自动转换并展示：
- HEX
- HEXA
- RGB
- RGBA
- HSL
- HSLA
- HSV
- CMYK

4. 每个输出格式旁边都有 Copy 按钮。
点击后显示 Copied。

5. 显示颜色预览：
- 大色块
- 棋盘格背景用于透明颜色
- 显示当前颜色名称或代码

6. 增加原生颜色选择器：
<input type="color" />
选择颜色后自动更新转换结果。

7. 增加透明度滑块：
Alpha 0-100%
实时更新 RGBA、HSLA、HEXA。

8. 增加随机颜色按钮：
Random Color

9. 增加调色板生成：
基于当前颜色生成：
- Lighter 20%
- Lighter 10%
- Original
- Darker 10%
- Darker 20%
每个色块显示 HEX，并可点击复制。

10. 增加配色建议：
- Complementary
- Analogous 1
- Analogous 2
- Triadic 1
- Triadic 2
显示色块和 HEX，可复制。

11. 增加对比度检查器：
- Text color 输入框
- Background color 输入框
- 计算 contrast ratio
- 显示：
  Normal text WCAG AA: Pass/Fail
  Large text WCAG AA: Pass/Fail
  WCAG AAA: Pass/Fail
对比度算法按 WCAG relative luminance 公式实现。

12. 页面内容：
- 标题：Color Code Converter
- 副标题：Convert HEX, RGB, HSL, HSV, and CMYK color codes directly in your browser.
- How to use
- Features
- FAQ 至少 5 个
- Related tools：
  - JSON Formatter
  - Word Counter
  - Image Compressor

13. SEO metadata：
title:
Color Code Converter - HEX, RGB, HSL, HSV, CMYK | FileMagic

description:
Convert HEX, RGB, RGBA, HSL, HSLA, HSV, and CMYK color codes in your browser. Preview colors, copy CSS values, generate palettes, and check contrast.

14. 同时修改：
- src/app/page.tsx：在 Utility Tools 中加入 Color Code Converter，路径 /color-converter
- src/app/sitemap.ts：加入 /color-converter
- src/lib/i18n/en.ts：加入首页工具名和描述
- src/lib/i18n/zh.ts：加入中文工具名和描述
- 如果 Navbar 有 Utility Tools 或工具链接，也加入该工具

15. 代码质量：
- 不要引入大型依赖
- 不要用第三方颜色库，自己实现转换函数
- 处理边界值，例如 RGB 超出 0-255、HSL 百分比、短 HEX #fff
- npm run build 必须通过