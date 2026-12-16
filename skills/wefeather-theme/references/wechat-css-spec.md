# 微信公众号 HTML/CSS 安全合规与防崩版规范

在生成任何自定义主题、样式组件或文章正文 HTML 前，必须严格遵守以下微信公众号编辑器实测规范。

## 1. 标签白名单与黑名单

### 推荐使用
- **布局容器**：优先使用 `<section>`（微信编辑器对 `<section>` 的样式保留度最高，不易被自动拆段）
- **文本与排版**：`<p>`、`<span>`、`<strong>`、`<em>`、`<blockquote>`、`<ul>`、`<ol>`、`<li>`、`<hr>`、`<h1>`~`<h4>`
- **数据展示**：`<table>`、`<thead>`、`<tbody>`、`<tr>`、`<th>`、`<td>`（所有单元格必须自带内联 `border` 和 `padding`）
- **媒体与装饰**：`<img>`（必须已上传至微信图床域名）、纯静态 `<svg>`（仅图形路径，不含脚本/事件/`<foreignObject>`）

### 严禁使用（微信会直接剔除或触发安全拦截）
- `<style>` 样式块（微信粘贴/同步草稿时会丢弃或污染全局，**所有样式必须 100% 内联写在 `style="..."` 上**）
- `<script>`、`<iframe>`、`<object>`、`<embed>`、`<form>`、`<input>`、`<link>`、`<meta>`、`<base>`
- 任何事件属性（`onclick`、`onerror`、`onload` 等 `on*=`）与可执行协议（`javascript:`、`vbscript:`、`data:text/html`）
- 依赖外部 `class` 或第三方字体 `@font-face`

## 2. CSS 属性安全红线

| 类别 | 禁用 / 高崩版风险 | 推荐安全替代方案 |
| --- | --- | --- |
| 定位 | `position: fixed / absolute / sticky`、`z-index` | 标准文档流、`margin`/`padding` 留白 |
| 变量与函数 | `var(--color)`、`calc(...)`、`clamp(...)` | 直接写死具体 Hex 色值与 `px` 数值 |
| 网格布局 | `display: grid`（旧版客户端和编辑器易塌陷） | 简单横排用 `display: flex; align-items: center;`，多列结构化对比用 `<table>` |
| 相对单位 | `rem`、`em`（嵌套易放大）、`vw`/`vh` | 字号与间距一律使用 `px`，宽度可用 `%` + `max-width: 100%` |
| 盒模型与换行 | 宽表格/长代码不换行撑爆手机屏 | 统一加 `box-sizing: border-box; max-width: 100%; word-break: break-word;` |
| 负边距与重阴影 | 大负 `margin` 叠层、重 `box-shadow` | 轻量 `border: 1px solid ...` 与清晰浅色背景区分层次 |

## 3. 移动端黄金排版标尺

- **根容器**：`<section style="box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif; font-size: 15px; line-height: 1.8; color: #2C2C2C; letter-spacing: 0.6px; padding: 4px 2px;">`
- **正文段落**：`font-size: 15px; line-height: 1.8; color: #2C2C2C; margin: 0 0 16px 0; text-align: left;`（避免纯黑 `#000000`，深灰 `#2C2C2C`~`#333333` 手机阅读更舒适）
- **一级标题（H2 章节）**：`font-size: 18px; font-weight: 700; line-height: 1.45; margin: 28px 0 14px 0;`
- **二级标题（H3 小节）**：`font-size: 16px; font-weight: 700; line-height: 1.5; margin: 22px 0 10px 0;`
- **图片规范**：`<img src="<微信图床URL>" style="display: block; max-width: 100%; height: auto; margin: 16px auto; border-radius: 6px;" />`
- **超链接提醒**：微信公众号正文不支持随意跳转外部网页链接；外部资料建议放文末注释或提示读者复制网址，内部关联历史文章再使用微信文章链接。

## 4. 微信深色模式（Dark Mode）防坑技巧

1. **不要依赖“白字 + 透明底”**：深色模式下文字反色不可控，卡片浅色底请搭配明确边框（如 `border: 1px solid #E2E8F0`）和中高饱和度强调色。
2. **避免极浅灰文字**：辅助说明文字至少使用 `#64748B` 或 `#6B7280`，不要用 `#CCCCCC` 导致浅色/深色模式下均看不清。
3. **装饰色块保持克制**：全文主色不超过 1 个主色 + 1 个浅底色，避免五彩斑斓降低专业感。

## 5. 最小可用自定义组件范例（可直接改造）

```html
<!-- 章节编号标题示例 -->
<section style="margin: 28px 0 14px 0; display: flex; align-items: center; box-sizing: border-box;">
  <span style="display: inline-block; background-color: #1B5DFC; color: #FFFFFF; font-size: 13px; font-weight: 700; padding: 2px 8px; border-radius: 4px; margin-right: 10px; line-height: 1.4;">01</span>
  <span style="font-size: 18px; font-weight: 700; color: #1E293B; line-height: 1.4;">替换为章节标题</span>
</section>

<!-- 重点提示卡片示例 -->
<section style="margin: 18px 0; padding: 14px 16px; background-color: #F0F5FF; border-left: 4px solid #1B5DFC; border-radius: 0 8px 8px 0; box-sizing: border-box;">
  <p style="margin: 0 0 6px 0; font-size: 14px; font-weight: 700; color: #1B5DFC; line-height: 1.5;">核心结论</p>
  <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.75;">替换为重点总结文案，手机端阅读控制在 2~4 行最佳。</p>
</section>
```
