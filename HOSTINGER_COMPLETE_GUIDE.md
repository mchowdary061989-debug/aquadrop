# 🚀 Complete Hostinger Deployment Guide for AquaDrop Web App

## 📋 Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Step 1: Prepare Files Locally](#step-1-prepare-files-locally)
3. [Step 2: Build the Application](#step-2-build-the-application)
4. [Step 3: Create Deployment Package](#step-3-create-deployment-package)
5. [Step 4: Upload to Hostinger](#step-4-upload-to-hostinger)
6. [Step 5: Configure on Server](#step-5-configure-on-server)
7. [Step 6: Install Dependencies](#step-6-install-dependencies)
8. [Step 7: Start the Application](#step-7-start-the-application)
9. [Step 8: Configure Domain](#step-8-configure-domain)
10. [Troubleshooting](#troubleshooting)

---

## ✅ Pre-Deployment Checklist

### What You Need:
- [ ] Hostinger **VPS** or **Cloud Hosting** plan (NOT shared hosting)
- [ ] Access to **hPanel** (Hostinger control panel)
- [ ] **SSH access** or **Terminal** in hPanel
- [ ] Your computer with the project files
- [ ] Node.js installed on your computer (for building)

### Hostinger Requirements:
- **Node.js 16.x or higher** installed on server
- **npm** package manager
- **PM2** (for keeping app running) - we'll install this
- At least **1GB RAM**
- At least **10GB storage**

---

## 📦 Step 1: Prepare Files Locally

### 1.1 Navigate to Project Folder

Open **Command Prompt** (Windows) or **Terminal** (Mac/Linux) and go to your project:

```bash
cd FieldServiceWebApp
```

### 1.2 Verify Project Structure

Make sure you have these folders:
- `client/` - Frontend React app
- `server/` - Backend Node.js app
- `package.json` - Root package file

---

## 🔨 Step 2: Build the Application

### 2.1 Install Client Dependencies (if not done)

```bash
cd client
npm install
```

Wait for installation to complete.

### 2.2 Build the Frontend

```bash
npm run build
```

**This will:**
- Create optimized production files
- Generate `client/dist/` folder
- Take 1-2 minutes

**Wait for:** "Build completed successfully" message

### 2.3 Go Back to Root

```bash
cd ..
```

---

## 📁 Step 3: Create Deployment Package

### Option A: Using the Script (Easiest)

#### On Windows:
```bash
deploy-simple.bat
```

#### On Mac/Linux:
```bash
bash deploy-simple.sh
```

**This creates:** `deploy-package/` folder with all necessary files

### Option B: Manual Package Creation

If the script doesn't work, create manually:

1. **Create folder:** `deploy-package`
2. **Copy these folders:**
   - Copy entire `server/` folder → `deploy-package/server/`
   - Copy `client/dist/` folder → `deploy-package/client/`
3. **Copy file:**
   - Copy `package.json` → `deploy-package/`

---

## 📤 Step 4: Upload to Hostinger

### Method 1: Using hPanel File Manager (Easiest)

1. **Login to Hostinger hPanel**
   - Go to: https://hpanel.hostinger.com
   - Login with your Hostinger credentials

2. **Open File Manager**
   - In hPanel dashboard, find **"File Manager"**
   - Click to open

3. **Navigate to Your Domain Folder**
   - Usually: `public_html` or `domains/yourdomain.com/public_html`
   - Or create new folder: `aquadrop`

4. **Upload the Package**
   - Click **"Upload"** button (top menu)
   - Select the entire **`deploy-package`** folder
   - Wait for upload to complete (may take 5-10 minutes)

5. **Extract Files**
   - Right-click on `deploy-package` folder
   - Select **"Extract"**
   - Wait for extraction

6. **Move Files (Optional)**
   - If you want files in root, move contents from `deploy-package/` to current folder
   - Or keep them in `deploy-package/` folder

### Method 2: Using FTP (Alternative)

1. **Download FileZilla** (free): https://filezilla-project.org

2. **Get FTP Credentials**
   - In hPanel → **FTP Accounts**
   - Note: Host, Username, Password

3. **Connect to Server**
   - Open FileZilla
   - Enter credentials
   - Connect

4. **Upload Files**
   - Navigate to `public_html` or your domain folder
   - Upload entire `deploy-package` folder
   - Wait for upload

---

## ⚙️ Step 5: Configure on Server

### 5.1 Access Terminal/SSH

**In hPanel:**
1. Find **"Terminal"** or **"SSH Access"**
2. Click to open terminal

**OR use SSH:**
```bash
ssh username@your-server-ip
```

### 5.2 Navigate to Project Folder

```bash
cd public_html/deploy-package
# OR
cd domains/yourdomain.com/public_html/deploy-package
# OR wherever you uploaded the files
```

### 5.3 Create Environment File

```bash
cd server
nano .env
```

**Add these lines:**
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secret-random-key-change-this-12345
```

**Save:**
- Press `Ctrl + X`
- Press `Y`
- Press `Enter`

**Important:** Change `JWT_SECRET` to a random string (like: `aquadrop-secret-2024-xyz-123`)

---

## 📥 Step 6: Install Dependencies

### 6.1 Check Node.js Version

```bash
node -v
```

**Should show:** v16.x or higher

**If Node.js is NOT installed:**

1. In hPanel → **Node.js** section
2. Click **"Create Node.js App"**
3. Select version: **18.x** or **20.x**
4. Click **"Create"**

### 6.2 Install Server Dependencies

```bash
cd ~/public_html/deploy-package/server
# (Adjust path based on where you uploaded)

npm install --production
```

**Wait for installation** (2-3 minutes)

---

## 🚀 Step 7: Start the Application

### 7.1 Install PM2 (Process Manager)

```bash
npm install -g pm2
```

**PM2 keeps your app running 24/7**

### 7.2 Start the Application

```bash
cd ~/public_html/deploy-package/server
pm2 start index.js --name aquadrop
```

### 7.3 Save PM2 Configuration

```bash
pm2 save
pm2 startup
```

**Follow the instructions** that appear (usually just copy/paste a command)

### 7.4 Check Status

```bash
pm2 status
```

**Should show:** `aquadrop` with status `online`

### 7.5 View Logs (Optional)

```bash
pm2 logs aquadrop
```

---

## 🌐 Step 8: Configure Domain

### Option A: Using IP Address (Quick Test)

Your app will be accessible at:
```
http://your-server-ip:5000
```

**Test it:**
- Open browser
- Go to: `http://your-server-ip:5000`
- Should see login page

### Option B: Using Domain Name (Recommended)

#### 8.1 Set Up Nginx Reverse Proxy

1. **SSH into server** or use Terminal in hPanel

2. **Create Nginx Configuration**

```bash
sudo nano /etc/nginx/sites-available/aquadrop
```

3. **Add This Configuration:**

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Frontend (React app)
    location / {
        root /home/your-username/public_html/deploy-package/client;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

**Replace:**
- `yourdomain.com` with your actual domain
- `/home/your-username/` with your actual home path

4. **Save and Exit:**
   - `Ctrl + X`, then `Y`, then `Enter`

5. **Enable Site:**

```bash
sudo ln -s /etc/nginx/sites-available/aquadrop /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

6. **Set Up SSL (HTTPS):**

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

**Follow the prompts** to complete SSL setup

---

## 📝 Complete File Structure on Server

After deployment, your server should have:

```
/home/your-username/public_html/deploy-package/
├── server/
│   ├── data/
│   │   └── db.json          (Database - BACKUP THIS!)
│   ├── middleware/
│   ├── routes/
│   ├── .env                 (Environment variables)
│   ├── database.js
│   ├── index.js
│   └── package.json
├── client/
│   ├── assets/              (Built frontend files)
│   ├── index.html
│   └── ... (other built files)
└── package.json
```

---

## ✅ Verification Checklist

After deployment, verify:

- [ ] Files uploaded successfully
- [ ] `.env` file created in `server/` folder
- [ ] Node.js installed (v16+)
- [ ] Dependencies installed (`npm install` completed)
- [ ] PM2 installed
- [ ] Application started with PM2
- [ ] PM2 shows status "online"
- [ ] Can access app via IP:port or domain
- [ ] Login page loads
- [ ] Can login with admin/technician credentials

---

## 🔧 Troubleshooting

### App Won't Start

**Check PM2 logs:**
```bash
pm2 logs aquadrop
```

**Common issues:**
1. **Port already in use:**
   - Change `PORT` in `server/.env` to `3001` or `8000`
   - Restart: `pm2 restart aquadrop`

2. **Missing dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Database error:**
   ```bash
   # Check if data folder exists
   ls -la server/data/
   # Create if missing
   mkdir -p server/data
   ```

### Can't Access the Site

1. **Check if app is running:**
   ```bash
   pm2 status
   ```

2. **Check firewall:**
   - In hPanel → **Firewall**
   - Ensure port 5000 (or your port) is open

3. **Check Nginx (if using domain):**
   ```bash
   sudo systemctl status nginx
   sudo nginx -t
   ```

### Database Issues

1. **Check file permissions:**
   ```bash
   ls -la server/data/
   chmod 644 server/data/db.json
   ```

2. **Check if database file exists:**
   ```bash
   cat server/data/db.json
   ```

### Port Conflicts

If port 5000 is in use:

1. **Edit `.env` file:**
   ```bash
   cd server
   nano .env
   ```
   Change: `PORT=5000` to `PORT=3001`

2. **Restart app:**
   ```bash
   pm2 restart aquadrop
   ```

---

## 🔄 Updating the Application

When you need to update:

1. **On your computer:**
   - Make changes
   - Run `deploy-simple.bat` (or `.sh`)
   - Upload new `deploy-package` folder

2. **On server:**
   ```bash
   cd ~/public_html/deploy-package
   # Replace files (or extract new package)
   cd server
   npm install
   pm2 restart aquadrop
   ```

---

## 💾 Database Backup

**IMPORTANT:** Backup your database regularly!

### Manual Backup:

```bash
# Copy database file
cp server/data/db.json ~/backups/db-$(date +%Y%m%d).json
```

### Using PM2 Script (Advanced):

Create backup script and schedule it (optional)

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

# Check Node.js version
node -v

# Check if port is in use
netstat -tulpn | grep 5000
```

---

## 🎉 Success!

Once everything is set up:

- **Access your app:** `http://yourdomain.com` or `http://your-ip:5000`
- **Login:**
  - Admin: `admin` / `admin123`
  - Technician: `technician` / `password123`

**Your AquaDrop Web App is now live on Hostinger!** 🚀

---

## 📋 Deployment Summary

1. ✅ Build frontend (`npm run build` in client/)
2. ✅ Create deployment package (run script or manual)
3. ✅ Upload to Hostinger (File Manager or FTP)
4. ✅ Extract files
5. ✅ Create `.env` file in `server/`
6. ✅ Install dependencies (`npm install` in server/)
7. ✅ Install PM2 (`npm install -g pm2`)
8. ✅ Start app (`pm2 start index.js --name aquadrop`)
9. ✅ Configure domain (optional, with Nginx)
10. ✅ Access and test!

---

**Need Help?** Check the troubleshooting section or contact Hostinger support!






