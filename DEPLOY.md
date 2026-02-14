# PROSMART ESTATE - Deployment Guide

This guide will help you deploy the PROSMART ESTATE application to make it live with your GoDaddy domain.

## Prerequisites
- GoDaddy domain (already purchased)
- GitHub account (to store your code)
- Render.com account (free for backend)
- Netlify.com account (free for frontend)

---

## Step 1: Push Code to GitHub

1. Create a new repository on GitHub
2. Push your PROSMART code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/lordlylexxx/PROSMART.git
git push -u origin main
```

---

## Step 2: Deploy Backend to Render

1. Go to [Render.com](https://render.com) and sign up (use GitHub to sign up)
2. After signing in, click **"New +"** → **"Web Service"**
3. Connect your GitHub and select the **PROSMART** repository
4. Configure the following settings:
   - **Name:** `prosmart-api`
   - **Environment:** `Node` (should auto-detect)
   - **Branch:** `main`
   - **Region:** `Singapore` (or closest to you)
   - **Root Directory:** Leave empty
   - **Build Command:** `npm install`
   - **Start Command:** `node server/server.js`
   - **Instance Type:** Select **Free** (scroll down to find free tier)
5. Click **"Create Web Service"**
6. Wait 2-3 minutes for deployment to complete
7. Once deployed, copy your backend URL (e.g., `https://prosmart-api.onrender.com`)

**Your backend is now live at:** `https://prosmart-api.onrender.com/`

---

## Step 3: Deploy Frontend to Netlify

1. Go to [Netlify.com](https://netlify.com) and sign up (use GitHub)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub and select the **PROSMART** repository
4. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
   - **Branch:** `main`
5. Click **"Deploy Site"**

Once deployed, you'll get a Netlify URL (e.g., `https://prosmart.netlify.app`)

---

## Step 4: Connect Backend to Frontend (Important!)

After deploying, you need to update the backend to allow connections from your Netlify site:

1. Go to your **Render dashboard** → Click on your **prosmart-api** service
2. Click **"Environment"** tab
3. Add a new environment variable:
   - **Key:** `ALLOWED_ORIGINS`
   - **Value:** Your Netlify URL (e.g., `https://prosmart.netlify.app`)
4. Click **"Save Changes"**
5. Wait 1 minute for the backend to restart

---

## Step 4: Update API Configuration

1. In `src/context/DataContext.js`, the API is already set to `/api` (relative path)
2. This will work with Netlify's proxy configuration

---

## Step 5: Connect GoDaddy Domain

### Option A: Using Netlify DNS (Recommended)

1. In Netlify, go to **Domain Management**
2. Click "Add custom domain" and enter your GoDaddy domain
3. Netlify will provide nameservers
4. Go to **GoDaddy → DNS Management**
5. Replace nameservers with Netlify's nameservers

### Option B: Point to Netlify

1. Go to **GoDaddy → DNS Management**
2. Add CNAME record:
   - **Name:** www
   - **Value:** your-netlify-site.netlify.app
3. Add URL Redirect (optional):
   - **Name:** @ (or your domain)
   - **Points to:** https://www.yourdomain.com

---

## Step 6: Test Your Live Site

Visit your GoDaddy domain to verify:
- [ ] Homepage loads correctly
- [ ] Login/Register works
- [ ] Dashboard loads for all user types

---

## Quick Summary

| Component | Service | URL Example |
|-----------|---------|-------------|
| Backend | Render | https://prosmart-api.onrender.com |
| Frontend | Netlify | https://prosmart.netlify.app |
| Domain | GoDaddy | www.yourdomain.com |

---

## Troubleshooting

**CORS Issues:**
If you get CORS errors, update `server/server.js`:
```javascript
app.use(cors({
  origin: ['https://yourdomain.com', 'https://www.yourdomain.com']
}));
```

**API Not Connecting:**
Make sure your backend is running and the URL is correct in the frontend context files.

**Build Errors:**
Make sure all dependencies are in package.json and run `npm install` locally first.

**Environment Variables (for Render):**
In your Render dashboard, add these environment variables:
- `ALLOWED_ORIGINS` - Your Netlify domain (e.g., `https://prosmart.netlify.app,https://www.yourdomain.com`)
- `JWT_SECRET` - A random string for JWT authentication
- `MONGO_URI` - Your MongoDB connection string (if using MongoDB Atlas)

