# 📋 Render Deployment - Step by Step Manual Fix

## 🎯 Complete Manual Fix Instructions

Follow these steps **exactly** to fix your Render deployment.

---

## Step 1: Access Render Dashboard

1. Open browser
2. Go to: **https://dashboard.render.com**
3. Login with your account
4. You should see your dashboard

---

## Step 2: Open Your Service

1. **Find** your service in the list (probably named `aquadrop`)
2. **Click on it** to open

---

## Step 3: Open Settings Tab

1. **Look at the top** - you'll see tabs: "Events", "Logs", "Settings", etc.
2. **Click "Settings"** tab
3. **Scroll down** to see all settings

---

## Step 4: Fix Root Directory (MOST IMPORTANT!)

### Find Root Directory Field

1. **Scroll down** in Settings
2. **Look for** a field labeled **"Root Directory"**
   - It's a text input field
   - Might be near "Build Command" or "Start Command"

### Check Current Value

1. **Look at** what's in the Root Directory field
2. **If it says:**
   - `src` → **WRONG!** Delete it
   - `./src` → **WRONG!** Delete it
   - `.` → **CORRECT!** Leave it
   - **Empty** → **CORRECT!** Leave it

### Fix It

1. **Click inside** the Root Directory field
2. **Select all text** (Ctrl+A or Cmd+A)
3. **Delete it** (Backspace or Delete)
4. **Leave it EMPTY** OR type: `.` (just a dot)
5. **DO NOT** type anything else

---

## Step 5: Verify Build Command

1. **Find "Build Command"** field
2. **Should say:** `npm install`
3. **If different, change it to:** `npm install`

---

## Step 6: Verify Start Command

1. **Find "Start Command"** field
2. **Should say:** `node server.js` OR `node index.js`
3. **If different, change it to:** `node server.js`

---

## Step 7: Check Environment Variables

1. **Find "Environment Variables"** section
2. **Click "Add Environment Variable"** if needed
3. **Make sure these exist:**
   - **Key:** `NODE_ENV` → **Value:** `production`
   - **Key:** `JWT_SECRET` → **Value:** `your-random-secret-key-12345`
   - **Key:** `PORT` → **Value:** `5000` (optional)

---

## Step 8: Save Changes

1. **Scroll to bottom** of Settings page
2. **Find "Save Changes"** button (usually blue)
3. **Click it**
4. **Wait** for confirmation (usually a green message)

---

## Step 9: Deploy

### Option A: Manual Deploy

1. **Go to "Events"** tab (or look for "Manual Deploy" button)
2. **Click "Manual Deploy"** button (usually top right)
3. **Select "Deploy latest commit"**
4. **Click "Deploy"**
5. **Wait 5-10 minutes**

### Option B: Auto Deploy

- If you have GitHub connected, just **push a new commit**
- Render will auto-deploy

---

## Step 10: Check Logs

1. **Go to "Logs"** tab
2. **Watch** the logs as it builds
3. **Look for:**
   - ✅ "Build completed successfully"
   - ✅ "Server running on port..."
   - ❌ Errors about missing files

---

## Step 11: Test Your App

1. **Find your URL** (usually at top of service page)
2. **Click it** or copy and paste in browser
3. **Should see** login page
4. **Login with:**
   - Admin: `admin` / `admin123`
   - Technician: `technician` / `password123`

---

## 🆘 If Still Not Working

### Option 1: Use Debug Script

1. **In Settings**, change **Start Command** to: `node debug.js`
2. **Save and deploy**
3. **Check Logs** - will show what Render sees
4. **Share the logs** with me

### Option 2: Delete and Recreate

1. **Go to Settings** → **Scroll to bottom**
2. **Find "Delete Service"** or "Danger Zone"
3. **Click "Delete"** and confirm
4. **Create new service** with correct settings from the start

---

## ✅ Success Checklist

- [ ] Root Directory is `.` or empty
- [ ] Build Command is `npm install`
- [ ] Start Command is `node server.js`
- [ ] Environment variables are set
- [ ] Changes are saved
- [ ] Service is deployed
- [ ] Logs show "Server running"
- [ ] URL is accessible

---

## 📞 Need More Help?

If you're still stuck:
1. **Check Logs** tab and share the error
2. **Take a screenshot** of your Settings page
3. **Share** what you see in Root Directory field

---

**Follow these steps carefully - Root Directory is the key!**


