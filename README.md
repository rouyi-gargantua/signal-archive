# 信号库发布说明

2026 年 12 月 13 日 · [打开信号库](https://rouyi-gargantua.github.io/signal-archive/) · [网站源码](https://github.com/rouyi-gargantua/signal-archive/tree/main) · [订阅服务源码](https://github.com/rouyi-gargantua/signal-archive/tree/back4app)

## 阅读和订阅

网站继续使用 GitHub Pages。点击封面进入全部篇目，点击分支末端的词可直接进入相应主题。展开「收录标准」可查看选文、排序和 SIG 规则。

点击文章的书签可新建订阅，也可输入已有订阅码。新建时请复制保存订阅码。换设备或清除网站数据后，打开「订阅」并输入原码，就能取回书签。订阅只同步收藏，不会发送邮件。

订阅码能读写整份书签，请妥善保管。刷新后页面无法再次显示原码。退出只会清除当前浏览器保存的登录凭据。丢失订阅码后，如果仍有设备保持登录，可以在该设备上查看原书目。

## 更新书目

公开页面来自 `main` 分支。篇目只在 `data.js` 中编辑，每个 ID 保持稳定，已有订阅和主题都用它定位文章。

1. 在 `INSERT-MARKER` 前追加新条目。维持现有字段和日期格式。仅有新增篇目时更新 `window.LATEST_BATCH`，修订已有内容时保留原批次。
2. 摘要写清问题或观察，摘评以小标题分段，另在 `limits` 写明证据边界。把正文里可以独立成句的判断放在 `highlights[0]`，另一处依据放在 `highlights[1]`。两处文字都须逐字对应正文。
3. 全部、主题、检索和订阅复用同一张卡片。主题导读和串读顺序在 `assets/topics.js`，只引用文章 ID。没有合适串读关系的文章仍可从全部和检索找到。
4. 发布前，在含有 `signal-archive` 和 `部署工具` 两个目录的父目录运行 `node 部署工具/核对信号库.cjs`。它检查字段、ID、主题引用、置顶、评分和划线。事实和评分理由仍需编辑核实。
5. 提交并推送网站分支。若要立即刷新旧缓存，可一并更新 `index.html` 中对应资源的版本参数。仅更新篇目时无需部署云函数。

## 订阅服务

[Back4App 控制台](https://backend.back4app.com/apps/8cd086f2-9986-4eae-b01f-1c56d7fd37f0/overview) 使用免费方案，数据库区域为美国东部。请求用量和限额以控制台为准。首页和检索从静态文件读取，无需订阅。

浏览器在本地生成随机订阅码，以派生出的密钥给请求签名。同步请求携带公钥、操作、篇目 ID、版本、时间和签名。服务端保存公钥、文章 ID 列表、版本及平台元数据。没有用户名、密码或明文订阅码字段。公开的客户端配置仅包含 Application ID 和 JavaScript Key。不能把管理员凭据写入网站或版本库。

云函数 `signalShelf` 管理 `SignalShelf` 表。表禁止客户端直接读写。若需修改，编辑 `部署工具/本地预览/cloud` 中的校验逻辑和入口，运行 `node 部署工具/构建云函数.cjs`，将生成的 `部署工具/发布/cloud/main.js` 部署到 [Cloud Code](https://backend.back4app.com/apps/8cd086f2-9986-4eae-b01f-1c56d7fd37f0/cloud_code)，然后用测试订阅验证。推送 `back4app` 分支只备份源码，不会更新云函数。

## 本机预览

本机目录已有配套文件。双击 `启动信号库.command`，或用带有 `node:sqlite` 的 Node.js 运行 `node 部署工具/本地预览/server.js`。验证所用版本为 Node.js 24。服务仅监听 127.0.0.1，默认端口 8765，使用单独的本机 SQLite 库。线上订阅码与预览库互不通用。

如从 GitHub 重建本机目录，将 `main` 分支放在 `signal-archive/`，将 `back4app` 分支里的 `部署工具/` 和启动脚本放在它旁边。网站发布目录只需包含 `main` 的文件。
