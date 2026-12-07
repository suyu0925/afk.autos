# 自动非暂离

[afk.autos](https://afk.autos) 是一个个人网站，用来记录项目、文章和随记。内容用 Markdown 编写，由 Astro 构建成静态页面。

- [`website/`](website/README.md) 包含网站源码、内容和独立的 Docker 工程。
- [`nginx/`](nginx/README.md) 包含公网反向代理，以及由 acme.sh 管理的 HTTPS 证书配置。

## 本地开发

本地开发需要 Node.js 22.12 或更高版本。从仓库根目录启动开发服务器。

```sh
cd website
npm ci
npm run dev
```

默认访问 `http://localhost:4321`。在 `website/src/content/` 下编辑项目、文章和随记，具体格式见 [网站说明](website/README.md#手动写内容)。

## 在服务器上部署

以下步骤将网站和反向代理部署到同一台装有 Docker 和 Docker Compose 的服务器。将 `afk.autos` 的 `A` 记录指向服务器的公网 IPv4 地址，并在云安全组和防火墙中放行入站 TCP `80` 和 `443`。如果设置了 `AAAA` 记录，对应的 IPv6 地址也需要能访问这两个端口。

在服务器的仓库根目录先启动网站，再启动反向代理。

```sh
docker compose -f website/compose.yaml up -d --build
docker compose -f nginx/compose.yaml up -d --build
```

网站容器发布在宿主机的 `127.0.0.1:8080`。反向代理通过 `afk-autos_default` Docker 网络访问 `afk-autos:8080`，对公网提供 HTTP 和 HTTPS。发布新的内容或网站源码时，重新运行第一条命令即可。

## HTTPS 证书

首次启动时，acme.sh 通过公网 `80` 端口完成 Let’s Encrypt HTTP-01 验证。证书签发后，Nginx 会启用 HTTPS。容器在每小时的第 17 分钟检查续期，成功后自动重载 Nginx。重建容器时保留 `certificates` Docker 卷，其中存放证书、私钥和 ACME 账户。

签发和续期结果会写入反向代理的容器日志。

```sh
docker compose -f nginx/compose.yaml logs -f nginx
```

看到 `Reload successful` 后，可以从外部网络访问 [https://afk.autos](https://afk.autos) 确认 HTTPS 已生效。签发重试方法见 [反向代理说明](nginx/README.md#签发和续期)。
