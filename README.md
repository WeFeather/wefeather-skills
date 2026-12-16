# wefeather-skills

微羽助手官方微信公众号 AI 运营模块化 Skill 集合（零 Python/Go 运行时依赖 · 100% Tools-First · 兼容国内全系 Agent 与 Windows/macOS）。

> **轻客户端 + 强 Skill 架构**：微羽桌面客户端专注于提供稳定的 AI 运行环境（本地 MCP 托管、三档权限安全沙箱、本地审计日志、跨平台一键安装与原子微信接口）；排版主题体系、自定义样式生成、发前合规体检编排、写稿防重与运营策略全部由本仓库的纯 Markdown Skill 灵活承载，容错更高、迭代更快、开箱即用。

## 包含的 7 个模块化技能

| Skill | 定位 | 核心场景 |
| --- | --- | --- |
| `wefeather` | 总路由与安全护栏 | 首步环境自检、多号防发错确认、高危发布/删评二次确认门禁 |
| `wefeather-write` | 选题写稿 | 读本号历史文风、热点调研、历史文章防重、去 AI 味成稿 |
| `wefeather-theme` | **自定义主题与样式生成** | 按品牌色/行业定制专属主题、抓取对标文章拆解视觉基因、严格按微信公众号 HTML/CSS 规范生成内联样式组件并可保存至个人收藏库 |
| `wefeather-layout` | 排版与发前体检 | 8 套 Skill 参考主题 + 9 种微信安全语义块内联 HTML 配方、原子工具编排发前体检（图床转存/敏感词/历史标题查重）、存草稿与唤起微羽原生编辑器 |
| `wefeather-ops` | 留言互动运营 | 发后自动抢占首评、读者留言四象限分层、输出《处理建议表》经人工确认后批量精选/回复/清理 |
| `wefeather-matrix` | 矩阵一稿多号分发 | 一稿多号差异化改写、标题冲突校验、强制输出《矩阵分发确认计划表》后再落草稿或提交隐私/错峰发布 |
| `wefeather-analytics` | 变现导向复盘与测款 | 聚合多号阅读、粉丝、流量主 eCPM 与隐私发布测款数据，生成下周高变现测款选题池 |

## 安装方式

### 方式一：微羽助手桌面端一键安装（推荐，国内高速直连）
打开微羽助手桌面客户端 → **「设置 → MCP 与 Skill → 宿主接入 & OSS 装 Skill」**，直接从微羽国内 OSS（`https://alcdn.wefeather.cn/mcp-skills/manifest.json`）拉取校验并自动适配 Windows（零 Symlink 物理复制）与 macOS 目录。

### 方式二：CLI 标准安装
```bash
npx skills add WeFeather/wefeather-skills
```

## 打包 OSS 产物与校验清单
```bash
npm run build:bundle
# 或指定版本与 OSS 基址：
node scripts/publish-oss.mjs --version 1.2.0 --base-url https://alcdn.wefeather.cn/mcp-skills
```
