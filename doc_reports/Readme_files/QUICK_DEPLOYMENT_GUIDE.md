# NetGains Website - Quick Deployment Guide

**🚀 Deploy in 5 Minutes**

---

## Option 1: Vercel (Easiest - Recommended)

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login
```bash
vercel login
```

### Step 3: Deploy
```bash
# Navigate to project directory
cd netgains-website

# Deploy to production
vercel --prod
```

**Done!** Your site is live at `https://your-project.vercel.app`

### Step 4: Add Custom Domain (Optional)
```bash
vercel domains add netgains.com
```

Follow DNS instructions provided by Vercel.

---

## Option 2: Netlify (Drop & Deploy)

### Step 1: Build Locally
```bash
pnpm install
pnpm run build
```

### Step 2: Deploy
1. Go to [app.netlify.com](https://app.netlify.com)
2. Drag and drop the `dist` folder
3. Done! Site is live

### Step 3: Add Custom Domain
1. Go to Domain Settings
2. Add custom domain: `netgains.com`
3. Follow DNS instructions

---

## Option 3: Cloudflare Pages

### Step 1: Push to Git
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Connect to Cloudflare
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Pages → Create a project
3. Connect Git repository
4. Build settings:
   - **Build command:** `pnpm run build`
   - **Build output:** `dist`
5. Deploy

**Done!** Site is live with Cloudflare's global CDN.

---

## Option 4: Traditional Server (Nginx)

### Step 1: Build
```bash
pnpm install
pnpm run build
```

### Step 2: Upload to Server
```bash
# Using SCP
scp -r dist/* user@yourserver.com:/var/www/netgains/

# OR using SFTP
sftp user@yourserver.com
put -r dist/* /var/www/netgains/
```

### Step 3: Configure Nginx
```bash
# Edit nginx config
sudo nano /etc/nginx/sites-available/netgains

# Add this:
server {
    listen 80;
    server_name netgains.com www.netgains.com;
    root /var/www/netgains;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/netgains /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Step 4: Add SSL
```bash
sudo certbot --nginx -d netgains.com -d www.netgains.com
```

**Done!** Site is live at `https://netgains.com`

---

## Minimum DNS Configuration

### Required DNS Records

```dns
# A Record (or CNAME to CDN)
A     @     123.456.789.101
A     www   123.456.789.101

# OR for CDN (Vercel/Netlify/Cloudflare)
CNAME www   your-project.vercel.app.
```

### SSL Certificate

**Let's Encrypt (Free):**
```bash
sudo certbot --nginx -d netgains.com -d www.netgains.com
```

**OR use CDN's automatic SSL** (Vercel/Netlify/Cloudflare all provide free SSL)

---

## Post-Deployment Checklist

### Immediately After Deploy

✅ Test homepage: `https://netgains.com`  
✅ Test a service page: `https://netgains.com/m3c`  
✅ Test contact page: `https://netgains.com/contact`  
✅ Test mobile view (iPhone/Android)  
✅ Verify HTTPS works  
✅ Check favicon displays correctly  

### Within 24 Hours

✅ Submit sitemap: `https://netgains.com/sitemap.xml` to Google Search Console  
✅ Add to Bing Webmaster Tools  
✅ Set up Google Analytics  
✅ Configure uptime monitoring (UptimeRobot.com - free)  
✅ Run Lighthouse audit (target: 90+ scores)  

### Within 1 Week

✅ Monitor Analytics for traffic  
✅ Check Search Console for indexing issues  
✅ Test all 29 pages  
✅ Verify emails work (contact form)  
✅ Set up automated backups  

---

## Quick Troubleshooting

### White Screen After Deploy?

**Cause:** Incorrect base path or build failed

**Fix:**
```bash
# Rebuild
rm -rf dist
pnpm run build

# Check dist folder exists
ls -la dist/
```

### 404 on Page Refresh?

**Cause:** Server not configured for SPA

**Fix:** Add rewrite rules (see deployment option above)

### Slow Loading?

**Check:**
1. Using CDN? (Vercel/Netlify/Cloudflare)
2. Gzip enabled?
3. Images optimized?
4. Test speed: [PageSpeed Insights](https://pagespeed.web.dev/)

---

## Emergency Rollback

### Vercel
```bash
vercel rollback
```

### Netlify
- Go to Deploys → Click previous deploy → Publish

### Manual Server
```bash
# Restore previous build
mv dist dist.new
mv dist.backup dist
sudo systemctl reload nginx
```

---

## Support

**Need Help?**
- Check full guide: `/DEPLOYMENT_REQUIREMENTS.md`
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Contact: dev@netgains.com

---

**Last Updated:** February 10, 2026  
**Version:** 1.0
