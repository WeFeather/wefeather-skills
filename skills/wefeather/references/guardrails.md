# 微羽助手安全护栏与错误自恢复手册

## 1. 面向用户的中文功能名对照

严禁在给用户的回复中打印 `mp_*`、`workerId`、`fileId`、`[ACCOUNT_NOT_LOGGED_IN]` 等内部标识符，统一转述为中文：
- `mp_doctor` → 「环境与公众号自检」
- `mp_fetch_article_url` → 「抓取文章正文」
- `mp_search_styles` → 「搜索文章排版样式」
- `mp_list_personal_styles` → 「获取个人收藏排版样式」
- `mp_save_personal_style` → 「保存自定义样式到个人收藏」
- `mp_upload_image` → 「上传图片到公众号图床/素材库」
- `mp_check_sensitive_words` → 「敏感词检测」
- `mp_check_draft_copyright` → 「原创版权校验」
- `mp_list_own_history_articles` → 「获取本号历史已发文章」
- `mp_save_article_draft` → 「保存图文草稿」
- `mp_open_draft_in_editor` → 「在微羽原生编辑器打开草稿」
- `mp_comment_published_article` → 「发后自动追加作者首评」
- `mp_list_latest_comments` / `mp_list_comments` → 「读取文章留言」
- `mp_reply_comment` / `mp_set_comment_elected` → 「回复/精选留言」

## 2. 常见错误 `nextAction` 处理策略

| 拦截原因 | 正确动作 |
| --- | --- |
| 目标公众号未登录 | 立即停止对该账号的所有工具调用，引导用户回微羽桌面端扫码登录 |
| 触发草稿安全模式拦截 | 告知用户当前处于安全保护状态；若为留言回复/精选，指引勾选「允许留言回复与精选」；若为群发或删除，指引在「设置 → MCP 与 Skill」切换至「完整发布模式」 |
| 隐私发布未授权 | 立即停止重试，引导用户前往微羽桌面端「隐私发布」页面完成第三方平台授权 |
| 正文含外链图片 | 逐张调用「上传图片到公众号图床/素材库」替换为微信图床链接后再保存草稿 |
| 自定义样式 HTML 安全校验未通过 | 移除 `<style>`/`<script>`/`<iframe>`、内联事件属性或可执行协议，改写为 100% 微信安全内联样式后重试 |
| 触发微信群发保护二维码 | 向用户展示返回的确认二维码，提示使用管理员微信扫码确认后查询发布结果 |
