# Quick Tunnel Redirect

固定入口页。部署到 Vercel 后，用户访问 Vercel 固定网址时，会自动跳转到 `NEXT_PUBLIC_TARGET_URL` 配置的 Quick Tunnel 地址。

## Local Dev

```powershell
pnpm install
Copy-Item .env.local.example .env.local
pnpm dev
```

把 `.env.local` 里的 `NEXT_PUBLIC_TARGET_URL` 改成当前的 Quick Tunnel 地址。

## Vercel Deploy

1. 把这个 `quick-tunnel-redirect` 目录推到一个 GitHub 仓库，或者作为现有仓库中的一个子目录。
2. 在 Vercel 新建 Project，导入仓库。
3. 如果它是子目录，Root Directory 选择 `quick-tunnel-redirect`。
4. Framework Preset 选择 `Next.js`。
5. Environment Variables 添加：

```txt
NEXT_PUBLIC_TARGET_URL=https://your-current-quick-tunnel.trycloudflare.com
```

6. 点击 Deploy。
7. 每次 Quick Tunnel 地址变化后，在 Vercel 更新 `NEXT_PUBLIC_TARGET_URL`，然后重新 Deploy。

二维码应该生成 Vercel 的固定网址，例如：

```txt
https://your-project.vercel.app
```

不要把二维码生成 Quick Tunnel 地址，因为 Quick Tunnel 地址会变化。
