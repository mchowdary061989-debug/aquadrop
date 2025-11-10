# ⚡ Render.com Quick Start (5 Minutes!)

## 🎯 Fastest Way to Deploy

### Step 1: Sign Up (1 minute)
1. Go to: **https://render.com**
2. Click **"Get Started for Free"**
3. Sign up with **GitHub** (easiest)

### Step 2: Create Web Service (2 minutes)
1. Click **"New +"** → **"Web Service"**
2. Connect your **GitHub repo** (or upload directly)
3. Fill in:
   - **Name:** `aquadrop`
   - **Root Directory:** `.` (dot) or leave **EMPTY**
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
4. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `my-secret-12345`
5. Click **"Create Web Service"**

### Step 3: Wait & Get URL (2 minutes)
1. **Wait 5-10 minutes** for deployment
2. **Get your URL:** `https://aquadrop.onrender.com`
3. **Access your app!**

**That's it!** 🎉

---

## 📋 Configuration Summary

| Setting | Value |
|---------|-------|
| **Root Directory** | `.` (dot) or **EMPTY** |
| **Runtime** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `node index.js` |
| **Environment** | `NODE_ENV=production`, `JWT_SECRET=your-secret` |

---

## 🔑 Login

- **Admin:** `admin` / `admin123`
- **Technician:** `technician` / `password123`

---

**Full guide:** See `RENDER_DEPLOY.md` for detailed instructions!

