# cloudflare-static 部署说明

本项目采用 **Worker + Static Assets** 模式：同一个 Worker 同时提供静态页面和代理功能，两者互不干扰。

## 工作原理

- 静态文件放在 `public/`（来自 webPages 的前端 demo 合集，`/` 为导航首页）。
- Cloudflare **优先返回静态文件**；当请求是 WebSocket 升级请求（代理）或路径在 `public/` 中不存在时，才交给 `worker.js` 处理。
- 因此：浏览器访问首页和各 demo 走静态托管；代理客户端发起的 WebSocket 连接走 Worker 代理逻辑。

## 当前启用的代理：Socks5 / HTTP

`worker.js` 来自 `s5http_wkpgs/_worker.js`，是一个未混淆的标准 Worker 脚本，提供 Socks5/HTTP 代理（基于 WebSocket + `cloudflare:sockets`）。它稳定、不会触发启动 CPU 限制。

### 配置

打开 `worker.js` 顶部两行按需修改：

```js
const pyip = ['pyip.ygkkk.dpdns.org']; // 自定义 proxyip（可选）
const token = '';                       // 鉴权密码，客户端需保持一致；留空表示不鉴权
```

- `pyip`：反代 IP / 域名，留空则直连目标。
- `token`：设置后，客户端 WebSocket 握手需带 `Sec-WebSocket-Protocol: <token>`，否则返回 401。

### 客户端

使用支持 CF Workers Socks5/HTTP 代理的客户端（如本项目 `s5http_wkpgs/` 目录下的客户端），服务器地址填 `go.liyihao.eu.org`，TLS 开 WebSocket 端口 443。

## 为什么不用 VLESS / Trojan 脚本

`Vless_workers_pages/_worker.js` 和 `Trojan_workers_pages/_worker.js` 是高度混淆的脚本（600KB+）。它们在 Cloudflare Workers 运行时里执行时会触发启动 CPU 超限（错误 10021）或运行时卡死（错误 522），并连带导致静态页也无法访问。因此改用稳定的未混淆 Socks5/HTTP 脚本。

> 若你确实需要 VLESS/Trojan 协议，建议单独用一个 Cloudflare **Pages** 项目部署原始 `_worker.js`（Pages 原生支持，不走 esbuild 打包），与本站分离。

## 部署

构建命令保持为：

```bash
npx wrangler deploy
```

`wrangler.toml` 已配置好 `main = "worker.js"` 和 `[assets] directory = "./public"`，无需改动。
