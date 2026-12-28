---
title: "Running Node, Bun, pnpm, or Yarn apps with PM2"
difficulty: intermediate
readTime: 10 min read
summary: "Keep a long-running app alive on a server — auto-restarts on crash, survives reboots, and stays up whichever package manager you use."
---

PM2 is a process manager: it starts your app, restarts it if it crashes, keeps logs, and can bring it back up after a server reboot. This covers starting apps run with Node, Bun, pnpm, or Yarn, and getting PM2 itself to survive a reboot.

## 1. Install PM2

PM2 itself is a global CLI tool — install it with whichever package manager you have on the server:

```sh
npm install -g pm2
# or
bun add -g pm2
# or
pnpm add -g pm2
# or
yarn global add pm2
```

## 2. Start your app

For a plain Node entry file, PM2 can run it directly:

```sh
pm2 start server.js --name my-app
```

If your app is started through a package.json script instead — the common case with Bun, pnpm, or Yarn — quote the whole command and PM2 will run it through a shell:

```sh
pm2 start "bun run start" --name my-app
# or
pm2 start "pnpm start" --name my-app
# or
pm2 start "yarn start" --name my-app
```

> --name sets the label you'll see in pm2 list and pm2 logs. Without it PM2 falls back to the entry filename, which gets confusing once you're running more than one app.

## 3. Or define it in an ecosystem file

For anything you'll redeploy more than once, an ecosystem file beats remembering CLI flags — it's checked into the repo and specifies the working directory, environment variables, and how the app is launched:

```js ecosystem.config.js
module.exports = {
  apps: [
    {
      name: "my-app",
      script: "pnpm",
      args: "start",
      cwd: "/var/www/my-app",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
```

```sh
pm2 start ecosystem.config.js
```

> script is the binary PM2 runs and args is what gets passed to it — set script to "bun" or "yarn" the same way to run those instead of pnpm.

## 4. Everyday commands

- pm2 list — see every app PM2 is managing, and whether it's up
- pm2 logs my-app — tail stdout/stderr for one app
- pm2 restart my-app — full restart
- pm2 reload my-app — zero-downtime restart, for apps started in cluster mode
- pm2 stop my-app / pm2 delete my-app — stop, or stop and remove from the list
- pm2 monit — live CPU/memory dashboard for all apps

## 5. Survive a reboot

By default, PM2's process list only lives in memory — a server reboot loses it. Save the current list, then generate and run the startup script for your OS's init system:

```sh
pm2 save
pm2 startup
```

> pm2 startup prints a command starting with sudo env PATH=... — copy and run that exact line. It registers a systemd (or equivalent) service that restores your saved process list on boot. Run pm2 save again any time you start or stop an app, so the saved list stays current.

→ [Once the app is up on its port, see the Nginx + HTTPS guide's reverse proxy section to put a domain in front of it.](/guides/nginx-server-with-https)
