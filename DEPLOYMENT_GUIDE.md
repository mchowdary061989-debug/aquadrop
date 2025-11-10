# AquaDrop Web App - Hostinger Deployment Guide

## 📋 Pre-Requirements

### Hostinger Hosting Plan Requirements

**You need one of these Hostinger plans:**
1. **VPS Hosting** (Recommended) - Full Node.js support
2. **Cloud Hosting** - Full Node.js support
3. **Shared Hosting** - Limited/No Node.js support (NOT recommended)

**Minimum Requirements:**
- Node.js 16.x or higher
- npm or yarn package manager
- At least 1GB RAM
- At least 10GB storage
- SSH access (for VPS/Cloud)

### Software Requirements on Server
- Node.js (v16+ recommended)
- npm (comes with Node.js)
- PM2 (for process management) - `npm install -g pm2`

---

## 📦 Files to Copy to Hostinger

### Option 1: Copy Entire Project (Recommended for first deployment)

**Copy these folders and files:**
```
FieldServiceWebApp/
├── server/              (ALL files - backend)
│   ├── data/           (IMPORTANT: Contains database)
│   ├── middleware/
│   ├── routes/
│   ├── scripts/
│   ├── database.js
│   ├── index.js
│   └── package.json
├── client/             (ALL files - frontend)
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── package.json         (Root package.json)
└── .env                 (Create this - see below)
```

### Option 2: Production Build (After first deployment)

**For production, you'll build the frontend:**
- `client/dist/` folder (built frontend)
- `server/` folder (backend)
- `package.json` files

---

## 🚀 Deployment Process

### Step 1: Prepare Your Local Project

1. **Create `.env` file in `server/` directory:**
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this
```

2. **Build the frontend:**
```bash
cd FieldServiceWebApp
cd client
npm install
npm run build
```
This creates the `client/dist/` folder.

### Step 2: Upload Files to Hostinger

#### Via FTP/SFTP (FileZilla, WinSCP, etc.)

1. **Connect to your Hostinger server:**
   - Host: Your server IP or domain
   - Username: Your FTP username
   - Password: Your FTP password
   - Port: 21 (FTP) or 22 (SFTP)

2. **Upload files to `/public_html/` or `/home/username/` directory:**
   ```
   /home/your-username/
   └── aquadrop/
       ├── server/
       ├── client/
       └── package.json
   ```

#### Via SSH (Recommended)

1. **Connect via SSH:**
   ```bash
   ssh username@your-server-ip
   ```

2. **Create project directory:**
   ```bash
   mkdir -p ~/aquadrop
   cd ~/aquadrop
   ```

3. **Upload files using SCP or Git:**
   ```bash
   # Option A: Using SCP (from your local machine)
   scp -r FieldServiceWebApp/* username@your-server-ip:~/aquadrop/
   
   # Option B: Using Git (recommended)
   git clone your-repo-url
   ```

### Step 3: Install Dependencies on Server

```bash
# SSH into your server
cd ~/aquadrop

# Install root dependencies
npm install

# Install server dependencies
cd server
npm install --production

# Install client dependencies (if not using built version)
cd ../client
npm install
npm run build
```

### Step 4: Configure Environment Variables

1. **Create `.env` file in `server/` directory:**
   ```bash
   cd ~/aquadrop/server
   nano .env
   ```

2. **Add these variables:**
   ```env
   NODE_ENV=production
   PORT=5000
   JWT_SECRET=your-very-secure-random-string-here
   ```

3. **Save and exit (Ctrl+X, then Y, then Enter)**

### Step 5: Set Up Process Manager (PM2)

```bash
# Install PM2 globally
npm install -g pm2

# Navigate to server directory
cd ~/aquadrop/server

# Start the application with PM2
pm2 start index.js --name aquadrop-api

# Save PM2 configuration
pm2 save

# Set PM2 to start on server reboot
pm2 startup
```

### Step 6: Configure Reverse Proxy (Nginx)

If you have a domain name, set up Nginx:

1. **Create Nginx configuration:**
   ```bash
   sudo nano /etc/nginx/sites-available/aquadrop
   ```

2. **Add this configuration:**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;

       # Frontend (React app)
       location / {
           root /home/your-username/aquadrop/client/dist;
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

3. **Enable the site:**
   ```bash
   sudo ln -s /etc/nginx/sites-available/aquadrop /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

### Step 7: Set Up SSL Certificate (HTTPS)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## 📁 File Structure on Server

After deployment, your server should have:

```
/home/your-username/aquadrop/
├── server/
│   ├── data/
│   │   └── db.json          (Database file - BACKUP THIS!)
│   ├── middleware/
│   ├── routes/
│   ├── .env                 (Environment variables)
│   ├── database.js
│   ├── index.js
│   └── package.json
├── client/
│   ├── dist/                (Built frontend - production files)
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── package.json
```

---

## ⚙️ Configuration Changes Needed

### 1. Update API Base URL (if needed)

If your API is on a different domain, update `client/src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' 
    ? 'https://yourdomain.com/api'  // Change this
    : '/api',
  // ...
});
```

### 2. Update CORS Settings (if needed)

In `server/index.js`, update CORS if frontend is on different domain:

```javascript
app.use(cors({
  origin: 'https://yourdomain.com',  // Your frontend domain
  credentials: true
}));
```

### 3. Database Path

The database file is at: `server/data/db.json`
- **IMPORTANT:** Backup this file regularly!
- It contains all your data (customers, services, inventory, users)

---

## 🔧 Maintenance Commands

### View Application Logs
```bash
pm2 logs aquadrop-api
```

### Restart Application
```bash
pm2 restart aquadrop-api
```

### Stop Application
```bash
pm2 stop aquadrop-api
```

### View Application Status
```bash
pm2 status
```

### Update Application
```bash
cd ~/aquadrop
# Pull latest changes (if using Git)
git pull

# Rebuild frontend
cd client
npm run build

# Restart server
pm2 restart aquadrop-api
```

---

## 🗄️ Database Backup

**CRITICAL:** Backup your database regularly!

```bash
# Create backup
cp ~/aquadrop/server/data/db.json ~/backups/db-$(date +%Y%m%d).json

# Or use PM2 to create automated backups
```

---

## 🌐 Access Your Application

- **Frontend:** `https://yourdomain.com`
- **API:** `https://yourdomain.com/api`

---

## ⚠️ Troubleshooting

### Application won't start
1. Check Node.js version: `node -v` (should be 16+)
2. Check PM2 logs: `pm2 logs aquadrop-api`
3. Check if port 5000 is available: `netstat -tulpn | grep 5000`

### Can't access the site
1. Check Nginx status: `sudo systemctl status nginx`
2. Check firewall: `sudo ufw status`
3. Check PM2 status: `pm2 status`

### Database issues
1. Check file permissions: `ls -la ~/aquadrop/server/data/`
2. Ensure directory exists: `mkdir -p ~/aquadrop/server/data`

### Port conflicts
If port 5000 is in use, change it in `server/.env`:
```env
PORT=3001
```

---

## 📝 Quick Deployment Checklist

- [ ] Hostinger VPS/Cloud plan activated
- [ ] SSH access configured
- [ ] Node.js installed (v16+)
- [ ] Files uploaded to server
- [ ] Dependencies installed (`npm install`)
- [ ] Frontend built (`npm run build` in client/)
- [ ] `.env` file created with correct values
- [ ] PM2 installed and configured
- [ ] Application started with PM2
- [ ] Nginx configured (if using domain)
- [ ] SSL certificate installed (HTTPS)
- [ ] Database file backed up
- [ ] Application accessible via browser

---

## 🔐 Security Recommendations

1. **Change default JWT_SECRET** in `.env`
2. **Use strong passwords** for all accounts
3. **Enable firewall:** `sudo ufw enable`
4. **Keep Node.js updated:** `npm install -g n && n stable`
5. **Regular backups** of `db.json`
6. **Monitor logs** regularly: `pm2 logs`

---

## 📞 Support

If you encounter issues:
1. Check PM2 logs: `pm2 logs aquadrop-api`
2. Check Nginx logs: `sudo tail -f /var/log/nginx/error.log`
3. Verify Node.js version: `node -v`
4. Check file permissions

---

## 🎉 Success!

Once deployed, your AquaDrop app will be accessible at:
- **URL:** `https://yourdomain.com`
- **Login:** Use your existing credentials






