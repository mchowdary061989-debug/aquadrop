# ⚡ Quick Deployment Reference Card

## 🚀 Fast Track to Deploy

### On Your Computer (5 minutes):

```bash
# 1. Build frontend
cd FieldServiceWebApp/client
npm install
npm run build

# 2. Create package
cd ..
deploy-simple.bat    # Windows
# OR
bash deploy-simple.sh   # Mac/Linux
```

**Result:** `deploy-package/` folder ready to upload

---

### On Hostinger (10 minutes):

#### 1. Upload
- hPanel → File Manager
- Upload `deploy-package` folder
- Extract it

#### 2. Configure
```bash
cd deploy-package/server
nano .env
```
Add:
```
NODE_ENV=production
PORT=5000
JWT_SECRET=your-random-secret-here
```

#### 3. Install & Start
```bash
npm install --production
npm install -g pm2
pm2 start index.js --name aquadrop
pm2 save
pm2 startup
```

#### 4. Access
- `http://your-ip:5000`
- Login: `admin` / `admin123`

---

## 📁 What Gets Uploaded

```
deploy-package/
├── server/          (Backend - ALL files)
│   ├── data/       (Database folder)
│   ├── routes/     (API routes)
│   ├── middleware/ (Auth middleware)
│   ├── index.js    (Main server file)
│   └── package.json
└── client/          (Frontend - Built files only)
    ├── index.html
    └── assets/      (JS, CSS files)
```

---

## 🔑 Important Files

- **Database:** `server/data/db.json` ← BACKUP THIS!
- **Config:** `server/.env` ← Contains secrets
- **Main App:** `server/index.js` ← Entry point

---

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| Port in use | Change PORT in `.env` |
| App won't start | Check `pm2 logs aquadrop` |
| Can't access | Check firewall, verify PM2 status |
| Database error | Check `server/data/` folder exists |

---

## 📞 Essential Commands

```bash
pm2 status          # Check if running
pm2 logs aquadrop   # View logs
pm2 restart aquadrop # Restart app
node -v             # Check Node.js version
```

---

**Full guide:** See `HOSTINGER_COMPLETE_GUIDE.md`






