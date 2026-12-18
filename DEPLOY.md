# Cloudflare Pages 部署说明（明文 VLESS + 静态页）

## 本次改动：修复 "Script startup exceeded CPU time limit"

上一次部署报 **启动 CPU 超限**，根源是源项目的 **600KB 混淆脚本**在模块顶层做大量字符串洗牌计算，
Cloudflare 无论 Workers 还是 Pages 都会限制启动阶段的 CPU 时间，因此混淆脚本过不了验证。

本次已把 `public/_worker.js` 换成源项目自带的 **明文版 VLESS 脚本**：
- 协议、uuid、用法 **完全不变**（还是 VLESS + WS + TLS），只是代码不混淆；
- 顶层零洗牌循环，启动极快，不会再触发 CPU 超限；
- 已本地实测：静态首页 ✅、demo ✅、`/<uuid>` 配置页 ✅、WebSocket 代理升级 101 ✅。

---

## 你要做的：只需重新部署（不用改任何 CF 设置）

代码已推送到 `main`，你现有的 Pages 项目会自动重新构建。如果没自动触发：

**你的 Pages 项目 → Deployments → 最新一次 → 点 Retry（重试）**

构建设置保持你上次填的即可（这台项目已经建好，不用重建）：

| 字段 | 值 |
|---|---|
| Framework preset | None |
| Build command | 留空 |
| Build output directory | `public` |
| Root directory | `/` |

> 如果之前域名已从旧 Workers 项目解绑，部署成功后到 **Settings → Domains** 把
> `go.liyihao.eu.org` 绑定到这个 Pages 项目。

---

## 部署后验证

- `https://go.liyihao.eu.org/` → 静态导航首页
- `https://go.liyihao.eu.org/<uuid>` → VLESS 配置/分享链接页
- VLESS 客户端：协议 VLESS + WS + TLS，服务器 `go.liyihao.eu.org`，端口 443，path `/<你的uuid>`

## 自定义变量（可选）

**Settings → Variables and Secrets**，不填则用脚本内置默认值：

| 变量 | 说明 | 默认值 |
|---|---|---|
| `uuid` | 节点 UUID | `86c50e3a-5b87-49dd-bd20-03c7f2735e40` |
| `proxyip` | 反代 IP/域名 | `pyip.ygkkk.dpdns.org` |

## 说明

- 静态页与代理共存：普通 GET 先查静态资源，命中就返回；节点路径（含 uuid）和 WebSocket 升级回退给 VLESS 代理。
- VLESS 和 Trojan 二选一，当前为 VLESS。
