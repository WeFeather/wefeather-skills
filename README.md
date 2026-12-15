# wefeather-skills

微羽助手官方微信公众号 AI 运营模块化 Skill 集合（零 Python/Go 运行时依赖 · 100% Tools-First · 兼容国内全系 Agent 与 Windows/macOS）。

> 所有确定性能力（9 种语义容器微信内联排版、16 项发前合规体检、对标文章主题提取、图片上传微信素材库、草稿读写、V1→V2 改稿差异追踪、留言管理与隐私发布）均由微羽助手桌面客户端与本地 MCP 服务承载；本仓库仅包含纯轻量 Markdown 规范，开箱即用。

## 包含的 6 个模块化技能

| Skill | 定位 | 核心场景 |
| --- | --- | --- |
| `wefeather` | 总路由与安全护栏 | 首步环境自检、多号防发错确认、高危发布/删评二次确认门禁 |
| `wefeather-write` | 选题写稿 | 读近期改稿差异、热点调研、历史文章防重、去 AI 味成稿 |
| `wefeather-layout` | 语义排版与体检 | 9 种语义容器、8 套内置主题、对标文章主题提取、16 项发前体检、唤起微羽原生编辑器 |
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
# 或指定版本与同步客户端离线包路径：
node scripts/publish-oss.mjs --version 1.1.0 --base-url https://alcdn.wefeather.cn/mcp-skills --sync-bundle ../we-feather-copilot/resources/wefeather-skills-bundle.zip
```
