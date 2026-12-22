# Pan · 雨夜工作室

GitHub Pages 版本的互动个人首页，基于雨夜工作室本地源码整理。

## 文件

- index.html 是首页。
- pastel.css 控制布局、配色和交互样式。
- room.js 管理物件、电脑、书桌拖动和本机手记。
- study.js 管理像素与色彩练习。
- room.png 与 desk.png 是房间和书桌图层。
- profile.html 是双语个人介绍与研究实践页面。

## 本地浏览

打开 index.html。所有图片和脚本需要与首页放在同一目录。
手记和书桌位置保存在当前浏览器的本地存储中。不同设备之间不会自动同步。

## 发布到 GitHub Pages

目标仓库为 hejpanpan/hejpanpan.github.io。将本目录中的网页和资源文件放在仓库根目录，保留仓库原有 README 中需要的说明。不要把整个 github-pages 文件夹作为首页目录上传。

在仓库 Settings → Pages 中选择从分支部署，指定 main 和根目录。部署完成后访问 https://hejpanpan.github.io 。发布前请检查个人介绍、图片和文字的公开范围。

## 后续改版

先保留当前版本的提交记录。修改颜色时从 CSS 变量开始。新增物件时同步维护 room.js 中的物件信息和位置。新增作品可以先写入 profile.html 的实践栏目，或添加独立的作品页面。
