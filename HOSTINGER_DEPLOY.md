# 🚀 Hostinger Deployment Guide - Step by Step

## 📋 What You Need

1. **Hostinger VPS or Cloud Hosting** (NOT shared hosting)
2. **Access to hPanel** (Hostinger control panel)
3. **Your computer** (to prepare files)

---

## 📦 Step 1: Prepare Files on Your Computer (5 minutes)

### On Windows:

1. **Open File Explorer**
2. **Go to:** `FieldServiceWebApp` folder
3. **Double-click:** `deploy-simple.bat`
4. **Wait** for it to finish (it will say "Deployment package created!")
5. **A new folder called `deploy-package`** will be created

### On Mac/Linux:

1. **Open Terminal**
2. **Go to:** `FieldServiceWebApp` folder
3. **Run:** `bash deploy-simple.sh`
4. **Wait** for it to finish
5. **A new folder called `deploy-package`** will be created

---

## 📤 Step 2: Upload to Hostinger (10 minutes)

### Method A: Using hPanel File Manager (Easiest)

1. **Login to Hostinger hPanel**
   - Go to: https://hpanel.hostinger.com
   - Login with your Hostinger account

2. **Open File Manager**
   - In hPanel, find **"File Manager"**
   - Click to open it

3. **Navigate to your domain folder**
   - Usually: `public_html` or `domains/yourdomain.com/public_html`
   - Or create a new folder: `aquadrop`

4. **Upload the package**
   - Click **"Upload"** button
   - Select the entire **`deploy-package`** folder
   - Wait for upload to complete

5. **Extract the files**
   - Right-click on `deploy-package` folder
   - Select **"Extract"**
   - Wait for extraction

### Method B: Using FTP (Alternative)

1. **Download FileZilla** (free): https://filezilla-project.org
2. **Get FTP credentials** from Hostinger hPanel
3. **Connect to your server** using FileZilla
4. **Upload the `deploy-package` folder**
5. **Extract on server** (via hPanel File Manager)

---

## ⚙️ Step 3: Configure Environment (5 minutes)

1. **In hPanel File Manager**, go to: `deploy-package/server/`

2. **Find file:** `.env.example`

3. **Rename it to:** `.env`
   - Right-click → Rename
   - Change `.env.example` to `.env`

4. **Edit the `.env` file:**
   - Right-click → Edit
   - Change this line:
     ```
     JWT_SECRET=change-this-to-a-random-secret-key
     ```
   - To something like:
     ```
     JWT_SECRET=my-super-secret-key-12345-aquadrop-2024
     ```
   - **Save** the file

---

## 🔧 Step 4: Install Node.js (If Not Already Installed)

### Check if Node.js is installed:

1. **In hPanel**, find **"Terminal"** or **"SSH Access"**
2. **Open Terminal**
3. **Type:** `node -v`
4. **Press Enter**

### If Node.js is NOT installed:

1. **In hPanel**, go to **"Node.js"** section
2. **Click "Create Node.js App"**
3. **Select Node.js version:** 18.x or 20.x
4. **Click "Create"**

---

## 📥 Step 5: Install Dependencies (5 minutes)

1. **Open Terminal** in hPanel

2. **Navigate to server folder:**
   ```bash
   cd deploy-package/server
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```
   - Wait for it to finish (may take 2-3 minutes)

---

## 🚀 Step 6: Start the Application

### Option A: Using PM2 (Recommended - Keeps app running)

1. **Install PM2:**
   ```bash
   npm install -g pm2
   ```

2. **Start the app:**
   ```bash
   cd ~/deploy-package/server
   pm2 start index.js --name aquadrop
   ```

3. **Save PM2 configuration:**
   ```bash
   pm2 save
   pm2 startup
   ```

### Option B: Using Node.js directly (Simple but stops when you close terminal)

1. **Start the app:**
   ```bash
   cd ~/deploy-package/server
   node index.js
   ```

2. **Keep terminal open** (app stops if you close it)

---

## 🌐 Step 7: Access Your Application

### If you have a domain:

1. **Your app will be at:** `http://yourdomain.com` or `https://yourdomain.com`
2. **Login with:** `technician` / `password123`

### If you only have IP address:

1. **Your app will be at:** `http://your-server-ip:5000`
2. **Login with:** `technician` / `password123`

---

## 🔒 Step 8: Set Up Domain (If You Have One)

1. **In hPanel**, go to **"Domains"**
2. **Point your domain** to the `deploy-package` folder
3. **Or create subdomain:** `app.yourdomain.com`

---

## ✅ Checklist

- [ ] Files prepared (`deploy-package` folder created)
- [ ] Files uploaded to Hostinger
- [ ] Files extracted
- [ ] `.env` file created and configured
- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] Application started (PM2 or node)
- [ ] Application accessible via browser
- [ ] Can login successfully

---

## 🛠️ Troubleshooting

### App won't start?

1. **Check Node.js version:**
   ```bash
   node -v
   ```
   Should be 16+ or higher

2. **Check if port 5000 is available:**
   ```bash
   netstat -tulpn | grep 5000
   ```

3. **Check PM2 logs:**
   ```bash
   pm2 logs aquadrop
   ```

### Can't access the app?

1. **Check if app is running:**
   ```bash
   pm2 status
   ```
   Should show "online"

2. **Check firewall:**
   - In hPanel, check **"Firewall"** settings
   - Make sure port 5000 is open

3. **Try different port:**
   - Edit `server/.env`
   - Change `PORT=5000` to `PORT=3000`
   - Restart app

### Database issues?

1. **Check if `data` folder exists:**
   ```bash
   ls -la deploy-package/server/data/
   ```

2. **Create if missing:**
   ```bash
   mkdir -p deploy-package/server/data
   ```

---

## 📝 Important Notes

1. **Database Location:**
   - Your database is at: `deploy-package/server/data/db.json`
   - **BACKUP THIS FILE REGULARLY!**
   - It contains all your data

2. **Keep App Running:**
   - Use PM2 to keep app running 24/7
   - App will restart automatically if it crashes

3. **Updates:**
   - To update: Re-upload files and restart app
   - Always backup `db.json` before updating

---

## 🎉 Success!

Once everything is set up:
- Your app is live at your domain or IP
- Login with: `technician` / `password123`
- Start managing your customers!

---

## 💡 Need Help?

If you get stuck:
1. Check Hostinger documentation
2. Contact Hostinger support
3. Check PM2 logs for errors: `pm2 logs aquadrop`

---

## 📞 Quick Reference Commands

```bash
# Check app status
pm2 status

# View logs
pm2 logs aquadrop

# Restart app
pm2 restart aquadrop

# Stop app
pm2 stop aquadrop

# Start app
pm2 start aquadrop
```

---

**Good luck with your deployment!** 🚀






