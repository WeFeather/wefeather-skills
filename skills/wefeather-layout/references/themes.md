# 8 套微信公众号参考主题设计体系（Skill 托管）

以下 8 套主题设计令牌由 Skill 提供，客户端不硬编码任何主题。AI 可直接按下列配色与字号生成 100% 内联样式 HTML，也可根据用户品牌色自由微调，或配合 `wefeather-theme` 定制全新主题。

| 主题名称 | 适用题材 | 主色 `primary` | 浅底 `tint` | 边框 `border` | 正文色 `text` | 标题特征 |
| --- | --- | --- | --- | --- | --- | --- |
| **科技蓝现代**（默认） | 产品发布、AI 科技、SaaS 实操 | `#1B5DFC` | `#F0F5FF` | `#D6E4FF` | `#262626` | 左侧 4px 蓝色竖条或圆角编号徽章 |
| **暖橙杂志** | 消费生活、运营故事、温暖观点 | `#EA580C` | `#FFF7ED` | `#FED7AA` | `#292524` | 暖橙色小圆点 + 底部浅橙色下划线 |
| **极简白纸** | 深度长文、个人随笔、产品思考 | `#111827` | `#F9FAFB` | `#E5E7EB` | `#1F2937` | 极简细线分割 + 纯黑加粗留白 |
| **商业深墨** | 行业研报、商业分析、B2B 案例 | `#0F172A` | `#F1F5F9` | `#CBD5E1` | `#1E293B` | 深墨底白字序号块 + 底部细分割线 |
| **翡翠自然** | 健康养生、教育成长、生活方式 | `#0D9488` | `#F0FDFA` | `#99F6E4` | `#1F2937` | 翡翠绿圆角胶囊标签 + 轻柔留白 |
| **财经数据** | 宏观财经、投资复盘、数据解读 | `#B91C1C` | `#FEF2F2` | `#FECACA` | `#1F2937` | 深红左边框 + 数据高亮底纹 |
| **文艺纸感** | 书影音评、人文访谈、深度特稿 | `#7C3AED` | `#F5F3FF` | `#DDD6FE` | `#2E2A33` | 居中短装饰线 + 优雅衬线/大行距（`1.9`） |
| **清单手册** | 教程指南、SOP 清单、工具评测 | `#2563EB` | `#EFF6FF` | `#BFDBFE` | `#1E293B` | 清晰的编号步骤卡 + 高对比提示条 |

## 通用正文基础样式模板

```html
<!-- 根包装容器（替换对应主题色值即可） -->
<section style="box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif; font-size: 15px; line-height: 1.8; color: #262626; letter-spacing: 0.6px;">
  <!-- 正文段落 -->
  <p style="margin: 0 0 16px 0; font-size: 15px; line-height: 1.8; color: #262626;">段落内容</p>
</section>
```
