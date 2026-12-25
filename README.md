# LinkGuard 脉联卫士

英文默认，中英文切换。直接在 Chrome 或 Safari 中打开 public/index.html，无需安装依赖。复制网站时请保留 assets 目录及 site.css、site.js 的相对位置。也可以在本目录运行 python3 -m http.server 5814 --bind 127.0.0.1 --directory public，在浏览器打开 http://127.0.0.1:5814/ 。

## 内容维护

- index.html 保存主体内容，中文对应 data-zh。site.js 管理首页轮播、硬件热点、相册、诊断演示、视频章节和试点文件下载。site.css 包含响应式样式和内嵌 Inter 字体，许可见 assets/Inter-OFL.txt。
- 首屏为团队提供的真实电路板、分光器和光纤照片。硬件默认显示实物板。红蓝布线图、三维设计图和原理图节选各有独立视图。工程资料不代表量产或性能验证。
- assets/bench.mp4 为旧片台架操作的 12 秒无声剪辑。assets/film.mp4 为 4 分 47 秒的 720p 双语字幕版。替换为真人配音成片时请保留相同文件名，若时长有变化请修改首页时长。
- 试点申请仅在浏览器生成文本文件。未接入邮箱、服务器或统计服务。演示的双端读数是教学示例。
- 使用外部公开托管前请确认往届视频中的第三方镜头可公开使用。原素材及参考研究见 assets/sources.txt。

## Cloudflare Workers

项目名为 `linkguard`，生产分支为 `main`，根目录为仓库根目录。构建命令留空，部署命令使用 `npx wrangler deploy`。静态资源仅从 `public/` 目录发布。

本地可运行 `npx wrangler deploy --dry-run` 检查配置，或运行 `npx wrangler dev --local` 预览网站。
