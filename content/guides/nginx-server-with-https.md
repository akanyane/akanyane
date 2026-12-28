---
title: "Setting up an Nginx website on a server, then adding HTTPS"
difficulty: beginner
readTime: 11 min read
summary: "Point a domain at a fresh server, serve it with Nginx, and lock it down with a free Let's Encrypt certificate."
---

This walks through serving a static site with Nginx on a fresh Ubuntu/Debian server, then upgrading it from plain HTTP to HTTPS with a free Let's Encrypt certificate. You'll need a server with a public IP and root or sudo access, plus a domain name you can point at it.

## 1. Point your domain at the server

In your domain registrar's DNS settings, create an A record for your domain (and one for the www subdomain) pointing at your server's public IP address.

```text DNS records
Type   Name   Value             TTL
A      @      203.0.113.10      3600
A      www    203.0.113.10      3600
```

DNS propagation can take a few minutes to a few hours. Confirm it resolves before moving on:

```sh
dig +short example.com
```

## 2. Install Nginx

```sh
sudo apt update
sudo apt install nginx -y
sudo systemctl enable --now nginx
```

Check that it's running — you should see active (running):

```sh
systemctl status nginx
```

## 3. Open the firewall

If you're using ufw, allow both HTTP and HTTPS traffic through the Nginx profile:

```sh
sudo ufw allow 'Nginx Full'
sudo ufw status
```

## 4. Point Nginx at your site

There are two common setups. If Nginx should serve static files directly, follow 4a. If your site is actually a running app — a Node, Bun, or Python process kept alive by PM2, a systemd service, or Supervisor — it's already listening on a local port, and Nginx just needs to forward requests to it; follow 4b instead.

## 4a. Serving static files directly

Create a directory for your site's files and drop in a placeholder page:

```sh
sudo mkdir -p /var/www/example.com/html
sudo chown -R $USER:$USER /var/www/example.com/html
echo "<h1>It works.</h1>" > /var/www/example.com/html/index.html
```

Create /etc/nginx/sites-available/example.com with a server block:

```nginx /etc/nginx/sites-available/example.com
server {
    listen 80;
    listen [::]:80;

    server_name example.com www.example.com;
    root /var/www/example.com/html;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

## 4b. Reverse proxying to an app on a port

Whatever keeps your app running — PM2, a systemd unit, or Supervisor — it should already be bound to a local port (say, 3000) and restarted automatically if it crashes or the server reboots. Nginx doesn't care which of those you used; it only needs the port. Point the server block at it with proxy_pass instead of root:

```nginx /etc/nginx/sites-available/example.com
server {
    listen 80;
    listen [::]:80;

    server_name example.com www.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

> The Upgrade/Connection headers let WebSocket connections pass through the proxy — drop them if your app doesn't use WebSockets.

→ [Need to get the app running and staying up first? See the PM2 guide for Node, Bun, pnpm, and Yarn apps.](/guides/running-apps-with-pm2)

Whichever server block you wrote, enable the site by symlinking it into sites-enabled, then test and reload the config:

```sh
sudo ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

> sudo nginx -t validates the config before you reload — always run it after editing an Nginx config file.

## 5. Verify plain HTTP works

Visit http://example.com in a browser. You should see the placeholder page, or your app's response if you're reverse proxying. Once that works, it's safe to move on to HTTPS.

## 6. Install Certbot and get a certificate

Certbot's Nginx plugin can request a certificate and edit your server block for you in one step:

```sh
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d example.com -d www.example.com
```

Certbot will ask for an email (for renewal/expiry notices) and whether to redirect HTTP traffic to HTTPS — choose the redirect option. It then rewrites your server block to listen on 443 with the new certificate and adds a redirect from port 80.

## 7. Confirm auto-renewal

Let's Encrypt certificates expire every 90 days. The certbot package installs a systemd timer that renews them automatically — confirm it's active and do a dry run:

```sh
systemctl list-timers | grep certbot
sudo certbot renew --dry-run
```

## 8. Done

Visit https://example.com — you should get a valid certificate and a padlock in the browser, with http:// requests automatically redirected to https://.
