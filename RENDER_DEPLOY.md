# 🚀 Deploy AquaDrop to Render.com (FREE Hosting)

## ⭐ Why Render.com?

- ✅ **100% FREE** to start
- ✅ **No credit card** required
- ✅ **Easy web interface** - no technical knowledge needed
- ✅ **Automatic HTTPS** - secure by default
- ✅ **Auto-deploys** from GitHub
- ✅ **Works immediately**

---

## 📋 Pre-Requirements

### What You Need:
- [ ] Render.com account (free)
- [ ] GitHub account (free) - OR upload directly
- [ ] Your `FieldServiceWebApp` folder

### What You DON'T Need:
- ❌ No server management
- ❌ No SSH access
- ❌ No command line knowledge
- ❌ No credit card

---

## 🚀 Step-by-Step Deployment

### Step 1: Create Render Account (2 minutes)

1. **Go to:** https://render.com
2. **Click:** "Get Started for Free"
3. **Sign up** with:
   - **GitHub** (recommended - easiest)
   - OR **Email** (if you don't have GitHub)
4. **Verify your email** (if using email)

### Step 2: Prepare Your Code

#### Option A: Using GitHub (Recommended)

1. **Create GitHub account** (if you don't have one): https://github.com
2. **Create new repository:**
   - Click "New repository"
   - Name: `aquadrop-app`
   - Make it **Public** (free tier requires public repo)
   - Click "Create repository"

3. **Upload your code:**
   - **Easiest:** Download GitHub Desktop: https://desktop.github.com
   - Open GitHub Desktop
   - Click "Add" → "Add Existing Repository"
   - Select your `FieldServiceWebApp` folder
   - Click "Publish repository"
   - Wait for upload

#### Option B: Direct Upload (No GitHub)

- You can upload directly to Render (see Step 3)

### Step 3: Deploy to Render (3 minutes)

1. **In Render Dashboard:**
   - Click **"New +"** button (top right)
   - Select **"Web Service"**

2. **Connect Repository:**
   - **If using GitHub:**
     - Click "Connect GitHub"
     - Authorize Render
     - Select your `aquadrop-app` repository
   - **If NOT using GitHub:**
     - Click "Public Git repository"
     - Enter repository URL (if you have one)
     - OR use "Manual Deploy" option

3. **Configure Service:**
   - **Name:** `aquadrop` (or any name you like)
   - **Region:** Choose closest to you
   - **Branch:** `main` or `master`
   - **Root Directory:** `.` (dot - means project root) OR leave **EMPTY**
   - **Runtime:** `Node`
   - **Build Command:** 
     ```
     npm install
     ```
   
   **Note:** The `postinstall` script in `package.json` will automatically:
   - Install server dependencies
   - Install client dependencies
   - Build the client
   - **Start Command:**
     ```
     node index.js
     ```
   
   **CRITICAL - Root Directory:**
   - **MUST be:** `.` (just a dot) OR **COMPLETELY EMPTY**
   - **MUST NOT be:** `src`, `./src`, or any other value
   - If set wrong, you'll get: "Cannot find module '/opt/render/project/src/index.js'"
   
   **Start Command:**
   - **MUST be:** `node index.js`
   - **MUST NOT be:** `npm start`, `cd server && npm start`, or `node src/index.js`

4. **Add Environment Variables:**
   - Click **"Advanced"** → **"Add Environment Variable"**
   - Add these:
     - **Key:** `NODE_ENV` → **Value:** `production`
     - **Key:** `PORT` → **Value:** `5000` (or leave default)
     - **Key:** `JWT_SECRET` → **Value:** `your-random-secret-key-here-12345`
   
   **Important:** Change `JWT_SECRET` to a random string!

5. **Click "Create Web Service"**

6. **Wait 5-10 minutes:**
   - Render will:
     - Install dependencies
     - Build frontend
     - Start server
   - Watch the logs in real-time!

7. **Get Your URL!**
   - Render gives you a URL like: `https://aquadrop.onrender.com`
   - Click it to access your app!

---

## ✅ After Deployment

### Access Your App:

1. **Open the URL** Render provides
2. **Login:**
   - **Admin:** `admin` / `admin123`
   - **Technician:** `technician` / `password123`

### Your App is Live! 🎉

---

## 🔧 Configuration Details

### Build Command:
```
cd client && npm install && npm run build
```
**What it does:** Installs frontend dependencies and builds production files

### Start Command:
```
cd server && npm install && npm start
```
**What it does:** Installs server dependencies and starts the Node.js server

### Environment Variables:
- `NODE_ENV=production` - Tells app it's in production
- `PORT=5000` - Server port (Render auto-assigns if not set)
- `JWT_SECRET=your-secret` - Secret key for authentication (CHANGE THIS!)

---

## 🔄 Updating Your App

### If Using GitHub:

1. **Make changes** to your code
2. **Push to GitHub:**
   - In GitHub Desktop: Click "Commit" → "Push"
   - OR use Git commands
3. **Render auto-deploys!** (takes 5-10 minutes)

### If Using Manual Deploy:

1. **Make changes** to your code
2. **In Render dashboard:**
   - Go to your service
   - Click **"Manual Deploy"**
   - Upload new files
   - Render re-deploys!

---

## 📊 Monitoring Your App

### View Logs:
1. **In Render dashboard**
2. **Click your service**
3. **Click "Logs" tab**
4. **See real-time logs!**

### Check Status:
- **Green dot** = Running
- **Yellow dot** = Building
- **Red dot** = Error

---

## ⚠️ Important Notes

### Free Tier Limits:
- **750 hours/month** free
- **Auto-sleeps** after 15 minutes of inactivity
- **Wakes up** when someone visits (takes 30-60 seconds)
- **Perfect for testing** and small use

### Database:
- Your database is at: `server/data/db.json`
- Render stores it on their servers
- **Backup regularly!** Use the Data Management page

### Environment Variables:
- **Never commit** `.env` file to GitHub
- **Set in Render dashboard** only
- **Keep `JWT_SECRET` secret!**

---

## 🛠️ Troubleshooting

### Build Fails?

1. **Check logs** in Render dashboard
2. **Verify** build command is correct:
   ```
   cd client && npm install && npm run build
   ```
3. **Check** `client/package.json` exists

### App Won't Start?

1. **Check logs** for errors
2. **Verify** start command:
   ```
   cd server && npm install && npm start
   ```
3. **Check** environment variables are set
4. **Verify** `JWT_SECRET` is set

### App Sleeps (Free Tier)?

- **Normal behavior** on free tier
- **Wakes up** when someone visits
- **Takes 30-60 seconds** to wake up
- **Upgrade** to paid plan to avoid sleeping

### Can't Access?

1. **Wait** for deployment to complete (5-10 minutes)
2. **Check** service status (should be "Live")
3. **Check** logs for errors
4. **Verify** URL is correct

---

## 📝 Quick Reference

### Render Dashboard:
- **URL:** https://dashboard.render.com
- **Services:** List of all your apps
- **Logs:** Real-time logs
- **Settings:** Environment variables, etc.

### Your App URL:
- Format: `https://your-service-name.onrender.com`
- Example: `https://aquadrop.onrender.com`

### Login Credentials:
- **Admin:** `admin` / `admin123`
- **Technician:** `technician` / `password123`

---

## 🎯 Deployment Checklist

- [ ] Render account created
- [ ] GitHub repository created (or ready to upload)
- [ ] Code uploaded to GitHub (or ready to upload)
- [ ] Web service created in Render
- [ ] Build command set: `cd client && npm install && npm run build`
- [ ] Start command set: `cd server && npm install && npm start`
- [ ] Environment variables added:
  - [ ] `NODE_ENV=production`
  - [ ] `JWT_SECRET=your-secret-key`
- [ ] Service deployed successfully
- [ ] URL received from Render
- [ ] App accessible via URL
- [ ] Can login successfully

---

## 🎉 Success!

Once deployed:
- ✅ Your app is live on the internet
- ✅ Accessible from anywhere
- ✅ HTTPS included (secure)
- ✅ Auto-updates from GitHub
- ✅ No server management needed!

**Your AquaDrop app is now live on Render.com!** 🚀

---

## 📞 Need Help?

1. **Render Docs:** https://render.com/docs
2. **Check logs** in Render dashboard
3. **Render Support:** Available in dashboard

---

## 🚀 Ready to Deploy?

**Go to:** https://render.com

**Follow the steps above!**

**Get your app live in 10 minutes!** ⚡

