# 自动非暂离

**人类偶尔离线，想法自动在线。**

[afk.autos](https://afk.autos) 的网站源码。项目、文章和随记用 Markdown 编写，由 Astro 生成静态网页。用文本编辑器和 Node.js 就可以独立维护。

## 在电脑上运行

安装 Node.js 22.12 或更高版本，然后在这个项目目录执行以下命令。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址，默认是 `http://localhost:4321`。如果 PowerShell 禁止执行 `npm.ps1`，可以把这些命令里的 `npm` 换成 `npm.cmd`。

## 手动写内容

1. 在下表对应的目录里复制一份现有的 Markdown，或者创建一个新的 `.md` 文件。
2. 给文件取一个简短的文件名，例如 `my-first-post.md`。文件名会用在网址里，例如 `/posts/my-first-post/`。
3. 填写文件开头的字段，再在第二行 `---` 分隔线之后写正文。
4. 用运行中的 `npm run dev` 预览列表和正文，也可以查看草稿。

| 内容 | 在这里新增文件 |
| --- | --- |
| 项目 | `src/content/projects/` |
| 文章 | `src/content/posts/` |
| 随记 | `src/content/notes/` |

文章和随记使用下面的格式。

```md
---
title: 离开键盘以后
description: 一句话介绍这篇内容。
date: "2026-12-07"
tags:
  - 随笔
draft: true
---

从这里开始写正文。
```

- `title`、`description` 和 `date` 是必填字段。日期使用带引号的 `YYYY-MM-DD`。
- `tags` 可省略。`draft: true` 的内容仅在开发预览中显示。准备发布时，把 `draft` 改成 `false` 或删掉这个字段。公开仓库里的 Markdown 源文件本身可见。
- 项目还需要 `status`，填写「制作中」「已上线」或「已归档」之一。可用 `featured: true` 让项目优先进入首页，也可用 `link` 和 `repository` 添加在线地址和源码地址。
- 图片可以放在 `public/images/`，在正文写 `![图片说明](/images/文件名.png)`。
- 仓库托管到 GitHub 后，也可以在网页上创建或编辑 Markdown 文件，再提交修改。

目前的三篇内容是首版示例，可以直接替换。首屏主文案在 `src/pages/index.astro`，全站名称和标语在 `src/lib/site.ts`。

## 手动发布

在项目目录执行检查和构建，然后预览实际构建产物。

```sh
npm run check
npm run build
npm run preview
```

检查完后，把 `dist/` 里的内容上传到静态网站托管服务的网站根目录。首次使用 `afk.autos` 时，在托管服务绑定该域名，再按托管服务给出的记录配置 DNS。站点配置以独立域名根路径为准。

如果将来希望每次提交后自动上线，可以在托管服务关联 Git 仓库，设置构建命令为 `npm run build`、输出目录为 `dist`，并选择满足 `package.json` 中 `engines.node` 要求的 Node.js 版本。

## 用 Docker 发布

在项目目录执行以下命令启动站点。每次手动更新 Markdown 或源码后，重新执行同一条命令即可构建并发布新版。

```sh
docker compose up -d --build
```

Docker 在构建阶段生成 `dist/`，运行阶段由 Nginx 提供静态页面。宿主机上的访问地址为 `http://127.0.0.1:8080`。要修改宿主机端口，在项目根目录的 `.env` 中设置 `AFK_PORT`，例如 `AFK_PORT=8090`。

已有的 Nginx 反向代理容器可加入本项目的 `afk-autos_default` 网络，并使用 `http://afk-autos:8080` 作为上游。容器内的 `127.0.0.1` 指向容器自身。若本项目使用了自定义 Compose 项目名，网络名也会随之变化。
