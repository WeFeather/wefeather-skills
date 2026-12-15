# 微羽助手安全护栏与错误自恢复手册

## 1. 面向用户的中文功能名对照

严禁在给用户的回复中打印 `mp_*`、`workerId`、`fileId`、`[ACCOUNT_NOT_LOGGED_IN]` 等内部标识符，统一转述为中文：
- `mp_doctor` → 「环境与公众号自检」
- `mp_list_themes` → 「获取内置排版主题」
- `mp_render_markdown` → 「微信语义排版渲染」
- `mp_preflight_check` → 「发前综合体检」
- `mp_save_article_draft` → 「保存图文草稿」
- `mp_open_draft_in_editor` → 「在微羽原生编辑器打开草稿」
- `mp_list_edit_diffs` → 「查询近期改稿差异」
- `mp_extract_article_theme` → 「提取对标文章排版主题」
- `mp_comment_published_article` → 「发后自动追加作者首评」
- `mp_list_latest_comments` / `mp_list_comments` → 「读取文章留言」
- `mp_reply_comment` / `mp_set_comment_elected` → 「回复/精选留言」

## 2. 常见错误 `nextAction` 处理策略

| 拦截原因 | 正确动作 |
| --- | --- |
| 目标公众号未登录 | 立即停止对该账号的所有工具调用，引导用户回微羽桌面端扫码登录 |
| 触发草稿安全模式拦截 | 告知用户当前处于安全保护状态；若为留言回复/精选，指引勾选「允许留言回复与精选」；若为群发或删除，指引在「设置 → MCP 与 Skill」切换至「完整发布模式」 |
| 隐私发布未授权 | 立即停止重试，引导用户前往微羽桌面端「隐私发布」页面完成第三方平台授权 |
| 正文含外链图片 | 逐张调用「上传图片到公众号图床/素材库」替换为微信图床链接后再重新体检与保存 |
| 触发微信群发保护二维码 | 向用户展示返回的确认二维码，提示使用管理员微信扫码确认后查询发布结果 |
