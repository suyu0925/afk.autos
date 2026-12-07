# afk.autos 反向代理

这个 Compose 工程发布宿主机的 TCP `80` 和 `443`，通过 Docker 网络将 `http://afk.autos` 和 `https://afk.autos` 转发到 `website` 的 `afk-autos:8080`。HTTP 会继续提供网站内容。

## 启动

域名的 `A` 记录需指向部署机器的公网 IPv4 地址。若设置了 `AAAA` 记录，也需保证对应 IPv6 地址的 `80` 和 `443` 可达。若机器位于路由器后面，需要把这两个公网端口转发到部署机器。

在仓库根目录运行以下命令。若 `website` 已运行，可以直接执行第二条。

```sh
docker compose -f website/compose.yaml up -d --build
docker compose -f nginx/compose.yaml up -d --build
```

默认连接 `afk-autos_default` 网络。如果网站使用自定义 Compose 项目名，可在 `nginx/.env` 中设置 `WEBSITE_NETWORK`。执行 Compose 命令时可以通过 `--env-file nginx/.env` 显式加载该文件。若站点已执行 `docker compose down` 并且代理仍连接着该网络，先停掉代理工程，再重启站点和代理。

## 签发和续期

Nginx 启动后即可处理 HTTP 请求。acme.sh 通过 `/.well-known/acme-challenge/` 完成 Let's Encrypt HTTP-01 验证。首次签发后，脚本启用 HTTPS 并平滑重载 Nginx。容器每小时检查一次，首次签发失败时会自动重试，到期前会自动续期并重载。证书、私钥和 ACME 账户保存在 `certificates` Docker 卷中。更新或重建容器时保留该卷。

```sh
docker compose -f nginx/compose.yaml logs -f nginx
```

如果启动时 DNS 或端口转发尚未就绪，配置完成后可以立即重试。

```sh
docker compose -f nginx/compose.yaml exec nginx certificate maintain
```
