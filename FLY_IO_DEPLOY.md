# 🚀 Deploy to Fly.io (FREE & EASY!)

## ⭐ Why Fly.io is Perfect

- ✅ **FREE tier** available
- ✅ **No credit card** required (for free tier)
- ✅ **Good for Node.js** apps
- ✅ **Simple deployment**
- ✅ **Works immediately**

---

## 🚀 Step-by-Step Deployment

### Step 1: Sign Up (1 minute)

1. **Go to:** https://fly.io
2. **Click "Sign Up"** or "Get Started"
3. **Sign up** with email or GitHub
4. **Verify your email** (if using email)

---

### Step 2: Install Fly CLI

**On Windows (PowerShell):**

```powershell
iwr https://fly.io/install.ps1 -useb | iex
```

**OR download from:** https://fly.io/docs/getting-started/installing-flyctl/

**On Mac/Linux:**

```bash
curl -L https://fly.io/install.sh | sh
```

---

### Step 3: Login

```bash
fly auth login
```

This will open a browser for authentication.

---

### Step 4: Deploy

1. **Navigate to your project directory:**
   ```bash
   cd FieldServiceWebApp
   ```

2. **Run:**
   ```bash
   fly launch
   ```

3. **Follow prompts:**
   - **App name:** (press Enter for auto-generated name)
   - **Region:** (choose closest to you, e.g., `iad` for US East)
   - **PostgreSQL:** (press Enter for No)
   - **Redis:** (press Enter for No)

4. **Fly.io automatically:**
   - Detects your Node.js app
   - Creates `fly.toml` config file
   - Deploys your app

5. **Get your URL!** (Fly.io provides it automatically)

**That's it!** Your app is live for FREE!

---

## ⚙️ Configure Environment Variables (Optional)

1. **Set environment variables:**
   ```bash
   fly secrets set NODE_ENV=production
   fly secrets set JWT_SECRET=your-random-secret-key-12345
   ```

2. **Redeploy:**
   ```bash
   fly deploy
   ```

---

## 🎯 Fly.io Auto-Detection

Fly.io automatically detects:
- ✅ Your Node.js app
- ✅ Your `package.json` scripts
- ✅ Your build process
- ✅ Your start command

**No configuration needed!**

---

## 📋 What Fly.io Does Automatically

1. **Reads** your `package.json`
2. **Runs** `npm install` (installs dependencies)
3. **Runs** `postinstall` script (installs server & client dependencies, builds client)
4. **Runs** `npm start` (starts your server)
5. **Provides** HTTPS URL automatically

---

## ✅ After Deployment

1. **Get your URL** from Fly.io dashboard
   - Format: `https://your-app-name.fly.dev`
2. **Access your app** - should see login page
3. **Login with:**
   - Admin: `admin` / `admin123`
   - Technician: `technician` / `password123`

---

## 🔄 Updating Your App

1. **Push changes** to GitHub
2. **Run:**
   ```bash
   fly deploy
   ```
3. **That's it!**

---

## 🆘 Troubleshooting

### If Fly.io doesn't auto-detect:

1. **Check `fly.toml`** file (created automatically)
2. **Verify** build and start commands
3. **Check logs:**
   ```bash
   fly logs
   ```

### If you need to set PORT:

1. **Check `fly.toml`** file
2. **Verify** PORT is set correctly
3. **Fly.io auto-assigns** PORT, but you can set it in `fly.toml`

### If app doesn't start:

1. **Check logs:**
   ```bash
   fly logs
   ```
2. **Look for errors** - common issues:
   - Missing environment variables
   - Port conflicts
   - Missing dependencies

---

## 🎉 Why Fly.io is Better

| Feature | Render | Fly.io |
|---------|--------|--------|
| **Free Tier** | ✅ Yes | ✅ Yes |
| **Auto-detect** | ❌ No | ✅ Yes |
| **Root Directory** | ⚠️ Manual | ✅ Auto |
| **Configuration** | ⚠️ Complex | ✅ Simple |
| **CLI Needed** | ❌ No | ✅ Yes |
| **Ease of Use** | ⭐⭐ | ⭐⭐⭐⭐ |

---

## 📞 Need Help?

Fly.io has excellent documentation and support.

**Fly.io Dashboard:** https://fly.io/dashboard

**Fly.io Docs:** https://fly.io/docs

**Fly.io Support:** https://community.fly.io

---

## ✅ Recommendation

**Use Fly.io** - it's FREE, easy, and works immediately!

**Link:** https://fly.io

**Deploy in 5 minutes for FREE!** 🚀


