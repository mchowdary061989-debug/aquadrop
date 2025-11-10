# 📦 Export Package Instructions for Hostinger

## What This Document Contains

This guide will help you create a complete export package of your AquaDrop web app that's ready to upload to Hostinger hosting.

---

## 📋 Files Included in Export Package

### ✅ What WILL Be Included:

1. **Server Files (Backend)**
   - All server code (`server/` folder)
   - Database file (`server/data/db.json`)
   - Routes, middleware, everything

2. **Client Files (Frontend - Built)**
   - Optimized production build (`client/dist/`)
   - HTML, CSS, JavaScript files
   - All assets

3. **Configuration Files**
   - `package.json` files
   - `.env.example` template

### ❌ What WON'T Be Included:

- `node_modules/` folders (too large, will install on server)
- Development files
- Source maps (optional)
- `.git/` folder (if exists)

---

## 🎯 Step-by-Step Export Process

### Step 1: Prepare Your Computer

1. **Open Command Prompt/Terminal**
2. **Navigate to project:**
   ```bash
   cd path/to/FieldServiceWebApp
   ```

### Step 2: Build Frontend

```bash
cd client
npm install
npm run build
cd ..
```

**Wait for:** "Build completed" message

### Step 3: Create Export Package

#### Windows:
```bash
deploy-simple.bat
```

#### Mac/Linux:
```bash
bash deploy-simple.sh
```

**This creates:** `deploy-package/` folder

### Step 4: Verify Package Contents

Check that `deploy-package/` contains:

```
deploy-package/
├── server/
│   ├── data/
│   ├── middleware/
│   ├── routes/
│   ├── index.js
│   ├── database.js
│   ├── package.json
│   └── .env.example
├── client/
│   ├── index.html
│   └── assets/ (or similar)
└── package.json
```

### Step 5: Compress Package (Optional but Recommended)

#### Windows:
- Right-click `deploy-package` folder
- Send to → Compressed (zipped) folder
- Name it: `aquadrop-deploy.zip`

#### Mac/Linux:
```bash
zip -r aquadrop-deploy.zip deploy-package/
```

**Why compress?**
- Faster upload
- Single file to manage
- Easier to extract on server

---

## 📤 Upload Methods

### Method 1: hPanel File Manager (Recommended)

1. **Login to hPanel**
2. **Open File Manager**
3. **Navigate to:** `public_html` or your domain folder
4. **Upload:**
   - If compressed: Upload `aquadrop-deploy.zip`
   - If not: Upload entire `deploy-package` folder
5. **Extract:**
   - Right-click zip file → Extract
   - Or extract `deploy-package` folder

### Method 2: FTP (FileZilla)

1. **Download FileZilla**
2. **Connect using FTP credentials from hPanel**
3. **Upload `deploy-package` folder or zip file**
4. **Extract on server** (via File Manager)

### Method 3: SSH/SCP (Advanced)

```bash
# From your computer
scp -r deploy-package username@your-server-ip:~/public_html/
```

---

## 📏 Package Size Estimate

- **Server files:** ~2-5 MB
- **Built frontend:** ~1-3 MB
- **Total:** ~5-10 MB (before compression)
- **Compressed:** ~2-5 MB

**Upload time:** 2-5 minutes (depending on connection)

---

## ✅ Pre-Upload Checklist

Before uploading, verify:

- [ ] Frontend built successfully (`client/dist/` exists)
- [ ] `deploy-package` folder created
- [ ] `server/` folder contains all files
- [ ] `client/` folder contains built files (not source)
- [ ] `.env.example` exists in `server/`
- [ ] No `node_modules` folders included
- [ ] Package size is reasonable (< 50 MB)

---

## 🔍 Verify Package Contents

### Server Should Have:
- ✅ `index.js` (main server file)
- ✅ `database.js` (database handler)
- ✅ `routes/` folder (all route files)
- ✅ `middleware/` folder (auth middleware)
- ✅ `data/` folder (database location)
- ✅ `package.json` (dependencies list)
- ✅ `.env.example` (config template)

### Client Should Have:
- ✅ `index.html` (main HTML file)
- ✅ `assets/` or similar (JS, CSS files)
- ✅ No `src/` folder (source code not needed)
- ✅ No `node_modules/` folder

---

## 🚀 After Upload

Once uploaded to Hostinger:

1. **Extract** the package
2. **Create `.env`** from `.env.example`
3. **Install dependencies:** `npm install` in `server/`
4. **Start app:** `pm2 start index.js --name aquadrop`

**See:** `HOSTINGER_COMPLETE_GUIDE.md` for full setup instructions

---

## 📝 Notes

- **Database:** Your `server/data/db.json` contains all data - BACKUP before uploading!
- **Secrets:** Never commit `.env` file - create it on server
- **Updates:** To update, repeat the process and replace files

---

## 🎯 Quick Summary

1. **Build:** `cd client && npm run build`
2. **Package:** Run `deploy-simple.bat` or `.sh`
3. **Compress:** (Optional) Create zip file
4. **Upload:** Via File Manager or FTP
5. **Extract:** On server
6. **Configure:** Create `.env` file
7. **Install:** `npm install` in `server/`
8. **Start:** `pm2 start index.js --name aquadrop`

**That's it!** Your app is deployed! 🎉

---

For detailed instructions, see: `HOSTINGER_COMPLETE_GUIDE.md`






