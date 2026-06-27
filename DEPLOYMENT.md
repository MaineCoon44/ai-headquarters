# Deployment Guide — AI Headquarters

## DigitalOcean App Platform (Static Site)

### Prerequisites
- DigitalOcean account
- GitHub repository: `https://github.com/MaineCoon44/ai-headquarters`
- This project committed to the `main` branch

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit — AI Headquarters V1"
   git remote add origin https://github.com/MaineCoon44/ai-headquarters.git
   git push -u origin main
   ```

2. **Create DigitalOcean App**
   - Go to [cloud.digitalocean.com/apps](https://cloud.digitalocean.com/apps)
   - Click **Create App**
   - Select **GitHub** as source
   - Choose `MaineCoon44/ai-headquarters` → branch `main`

3. **Configure Build Settings**
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Node Version:** 18 or 20

4. **Deploy**
   - Click **Next** through environment variables (none required)
   - Select the **Starter** plan ($5/mo static site)
   - Click **Create Resources**

5. **Custom Domain (optional)**
   - In App settings → Domains → Add domain
   - Add CNAME record in your DNS provider pointing to the DO app URL

### Auto-Deploy
Every push to `main` will automatically trigger a new deployment.

## Environment Variables
None required for V1. All data is static/hardcoded in the component files.
