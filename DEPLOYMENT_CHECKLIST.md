# ✅ AquaDrop Deployment Checklist for Hostinger

Use this checklist to ensure you don't miss any steps!

## 📦 Pre-Deployment

- [ ] Hostinger VPS/Cloud plan activated
- [ ] SSH/Terminal access available
- [ ] Node.js installed on your computer (for building)
- [ ] Project files ready on your computer

## 🔨 Local Preparation

- [ ] Navigated to `FieldServiceWebApp` folder
- [ ] Installed client dependencies: `cd client && npm install`
- [ ] Built frontend: `npm run build` (creates `client/dist/`)
- [ ] Ran deployment script: `deploy-simple.bat` (Windows) or `deploy-simple.sh` (Mac/Linux)
- [ ] Verified `deploy-package` folder created
- [ ] Checked `deploy-package` contains:
  - [ ] `server/` folder (with all files)
  - [ ] `client/` folder (built files from dist/)
  - [ ] `package.json` file

## 📤 Upload to Hostinger

- [ ] Logged into Hostinger hPanel
- [ ] Opened File Manager
- [ ] Navigated to correct folder (`public_html` or domain folder)
- [ ] Uploaded `deploy-package` folder
- [ ] Extracted the uploaded folder
- [ ] Verified files are in correct location

## ⚙️ Server Configuration

- [ ] Opened Terminal/SSH in hPanel
- [ ] Navigated to project folder
- [ ] Created `.env` file in `server/` folder
- [ ] Added to `.env`:
  - [ ] `NODE_ENV=production`
  - [ ] `PORT=5000` (or other port)
  - [ ] `JWT_SECRET=your-random-secret-key`
- [ ] Saved `.env` file

## 📥 Installation

- [ ] Checked Node.js version: `node -v` (should be 16+)
- [ ] Installed Node.js if missing (via hPanel)
- [ ] Navigated to `server/` folder
- [ ] Installed dependencies: `npm install --production`
- [ ] Installation completed without errors

## 🚀 Starting Application

- [ ] Installed PM2: `npm install -g pm2`
- [ ] Started app: `pm2 start index.js --name aquadrop`
- [ ] Saved PM2 config: `pm2 save`
- [ ] Set up auto-start: `pm2 startup` (and ran the command shown)
- [ ] Verified status: `pm2 status` shows "online"

## 🌐 Domain Configuration (Optional)

- [ ] Domain pointed to server
- [ ] Nginx configured (if using domain)
- [ ] SSL certificate installed (for HTTPS)
- [ ] Tested domain access

## ✅ Testing

- [ ] App accessible via IP:port or domain
- [ ] Login page loads correctly
- [ ] Can login as admin: `admin` / `admin123`
- [ ] Can login as technician: `technician` / `password123`
- [ ] Dashboard loads
- [ ] Can navigate to different pages
- [ ] No console errors in browser

## 💾 Backup

- [ ] Database file location noted: `server/data/db.json`
- [ ] Backup strategy planned
- [ ] First backup created

## 📝 Post-Deployment

- [ ] Changed default passwords (recommended)
- [ ] Tested all major features
- [ ] Verified data persistence
- [ ] Documented server details (IP, port, etc.)

---

## 🎯 Quick Command Reference

```bash
# Navigate to project
cd ~/public_html/deploy-package/server

# Check status
pm2 status

# View logs
pm2 logs aquadrop

# Restart
pm2 restart aquadrop

# Stop
pm2 stop aquadrop
```

---

**Once all items are checked, your app is fully deployed!** ✅






