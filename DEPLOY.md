# cloudflare-static 部署说明（Cloudflare Pages 原生模式）

本项目按源项目 `yonggekkk/Cloudflare-vless-trojan` 的官方方式部署：**Cloudflare Pages + 高级模式 `_worker.js`**，不走 `wrangler deploy`，因此不会触发 Workers 的启动 CPU 超限（错误 10021）。

## 目录与工作原理

- 静态站点输出目录：`public/`（来自 webPages 的前端 demo 合集，`/` 为导航首页）。
- 代理入口：`public/_worker.js`（源项目 VLESS 混淆脚本 + 一层静态转发逻辑）。
- Pages 高级模式下 `_worker.js` 接管全部请求，因此我们在其 `fetch` 入口加了转发逻辑：
  - 普通 GET/HEAD 请求先查静态资源，命中就返回静态页（首页、各 demo）；
  - WebSocket 升级请求、以及静态目录里不存在的路径（如 `/<uuid>`），回退给 VLESS 代理逻辑。
- 效果：浏览器访问首页/demo 走静态托管，代理客户端的 WebSocket 连接走 VLESS 代理，二者共存。

## Cloudflare 后台操作步骤（重点）

> 你的项目是 **Pages** 项目。当前构建命令填了 `npx wrangler deploy` 是错的，会导致 Workers 部署模式并触发各种报错。改成 Pages 原生即可。

1. 进入 [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → 选中 **`cloudflare-static`**（Pages 项目）。
2. 打开 **Settings（设置）** → **Build & deployment（构建和部署）** → **Build configuration（构建配置）** → 点 **Edit（编辑）**。
3. 按如下填写：
   - **Build command（构建命令）**：**留空**（删除 `npx wrangler deploy`，一个字都不要留）。
   - **Build output directory（构建输出目录）**：`public`
   - **Root directory（根目录）**：留空（默认 `/`）。
   - 保存。
4. （可选）配置环境变量：**Settings → Variables** 添加，不填则用脚本内置默认值：
   - `uuid`：你的节点 UUID（默认 `86c50e3a-5b87-49dd-bd20-03c7f2735e40`）
   - `proxyip`：反代 IP/域名（默认 `pyip.ygkkk.dpdns.org`）
   - `ip1` ~ `ip13`、`pt1` ~ `pt13`：订阅节点优选 IP/端口（可选）
5. 回到 **Deployments（部署）** 标签 → 点 **Retry（重试）** 或重新推送触发部署。
6. 部署完成后验证：
   - 浏览器打开 `https://go.liyihao.eu.org/` → 应看到静态导航首页；
   - 浏览器打开 `https://go.liyihao.eu.org/<你的uuid>` → 应看到 VLESS 配置信息/分享链接页。

## VLESS 客户端

- 协议：VLESS + WebSocket + TLS，服务器填 `go.liyihao.eu.org`，端口 443，path 填 `/<你的uuid>`，UUID 填上面那个值。
- 各平台客户端见源项目 `Vless_workers_pages/` 与 README 的说明。

## 关于 VLESS / Trojan 二选一

源项目的 VLESS 和 Trojan 是两套独立脚本，一个 Pages 项目只能用一个。当前启用的是 **VLESS**。若要换 Trojan：把 `Trojan_workers_pages/_worker.js` 的内容按同样方式（修 const + 加静态转发层）替换 `public/_worker.js`，变量改用 `pswd`，重新部署。
