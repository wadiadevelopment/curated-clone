# Custom Domain Setup Guide

## 🚀 Deployment Options

### Option 1: Vercel (Recommended for React Apps)
**Best for:** Easy deployment, great performance, free tier

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   - Link to existing project or create new
   - Set build command: `npm run build`
   - Set output directory: `dist`
   - Set install command: `npm install`

3. **Add Custom Domain:**
   - Go to Vercel dashboard → Your project → Settings → Domains
   - Add your domain (e.g., `yourdomain.com`)
   - Follow DNS instructions

### Option 2: Netlify
**Best for:** Drag-and-drop, good for static sites

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to https://netlify.com
   - Drag the `dist` folder to the deploy area
   - Or connect GitHub repo

3. **Add Custom Domain:**
   - Site settings → Domain management → Add custom domain
   - Update DNS records as instructed

### Option 3: Railway
**Best for:** Full-stack apps, Node.js hosting

1. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```

2. **Deploy:**
   ```bash
   railway login
   railway init
   railway up
   ```

3. **Add Custom Domain:**
   - Railway dashboard → Your project → Settings → Domains
   - Add your domain and follow DNS setup

### Option 4: Render
**Best for:** Free tier, easy Node.js deployment

1. **Connect Repository:**
   - Go to https://render.com
   - Connect your GitHub repo
   - Set build command: `npm run build`
   - Set start command: `npm start`

2. **Add Custom Domain:**
   - Service settings → Custom Domains → Add
   - Update DNS with provided records

## 🌐 DNS Configuration

### For Any Hosting Provider:

1. **Go to your domain registrar** (GoDaddy, Namecheap, etc.)
2. **Add these DNS records:**

**For Apex Domain (yourdomain.com):**
```
Type: A
Name: @
Value: [Your hosting provider's IP]
```

**For Subdomain (www.yourdomain.com):**
```
Type: CNAME
Name: www
Value: [Your hosting provider's domain]
```

### Provider-Specific DNS:

**Vercel:**
- Usually just add domain in dashboard, they handle DNS

**Netlify:**
- Add domain in dashboard, they provide DNS records

**Railway:**
- Add domain in dashboard, they provide DNS records

**Render:**
- Add domain in dashboard, they provide DNS records

## 🔧 Environment Variables

Set these in your hosting platform:

```
NODE_ENV=production
PORT=3000
```

## 📝 Build Configuration

Your `package.json` is already configured with:
- `build`: Creates production build in `dist/`
- `start`: Runs the Express server
- `build:start`: Build + start in one command

## 🧪 Testing

After deployment:
1. Visit your custom domain
2. Check that all routes work (SPA routing)
3. Test Discord status integration
4. Verify all assets load correctly

## 💡 Pro Tips

- **SSL:** All these platforms provide free SSL certificates
- **CDN:** Vercel and Netlify have global CDNs for fast loading
- **Analytics:** Add Google Analytics or similar for tracking
- **Monitoring:** Set up uptime monitoring for your domain

## 🆘 Troubleshooting

**Site not loading:**
- Check build logs for errors
- Verify `dist/` folder is being served
- Check environment variables

**Custom domain not working:**
- Wait for DNS propagation (can take 24-48 hours)
- Clear DNS cache: `ipconfig /flushdns` (Windows) or `sudo killall -HUP mDNSResponder` (Mac)
- Check DNS records with tools like `dig yourdomain.com`

**Discord status not showing:**
- Run `npm run test:lanyard` to verify API access
- Check CORS settings if needed