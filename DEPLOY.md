# cloudflare-static 部署说明

本项目采用 **Worker + Static Assets** 模式：同一个 Worker 同时提供静态页面和代理功能。

## 工作原理

- 静态文件放在 `public/`（来自 webPages 的前端 demo 合集，`/` 为导航首页）。
- Cloudflare 会**优先返回静态文件**；当请求的路径在 `public/` 中不存在时，才交给 `worker.js` 处理。
- 因此：访问站点首页和各个 demo 走静态托管；访问 `/<你的uuid>` 等代理路径走 Worker 代理逻辑。两者互不干扰。

## 当前启用的代理

默认启用 **VLESS**（`worker.js`，即 `Vless_workers_pages/_worker.js` 的副本）。

### 配置变量

在 Cloudflare 控制台 `Workers 和 Pages > 本项目 > 设置 > 变量` 中添加：

| 变量名 | 说明 |
| --- | --- |
| `uuid` | 你的 UUID（不填则用脚本内置的默认值） |
| `proxyip` | 可选，反代 IP/域名 |

> 脚本顶部也内置了默认值，可直接改 `worker.js` 第 1-2 行的 `userID` 和 `proxyIPs`。

### 切换到 Trojan

如果需要 Trojan 而不是 VLESS，只需两步：

1. 用 Trojan 脚本覆盖入口：
   ```bash
   cp Trojan_workers_pages/_worker.js worker.js
   ```
   > 注意：Trojan 脚本同理，若打包报 `Cannot assign to "X" because it is a constant`，把报错处声明的 `const` 改为 `let` 即可。
2. 变量改用 `pswd`（密码）和 `proxyip`。

然后重新部署。

> VLESS 与 Trojan 是两套互斥逻辑，一个 Worker 只能启用其一。

## 部署

构建命令保持为：

```bash
npx wrangler deploy
```

`wrangler.toml` 已配置好 `main = "worker.js"` 和 `[assets] directory = "./public"`，无需改动。
