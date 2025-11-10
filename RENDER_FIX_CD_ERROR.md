# 🔧 Fix: "sh: 1: cd: can't cd to server"

## ❌ The Error

Render can't find the `server` directory. This happens when:
- Root Directory is set incorrectly
- Files aren't in the expected location
- Start command uses relative paths incorrectly

---

## ✅ SOLUTION: Fix Render Settings

### Step 1: Go to Render Dashboard

1. **Login:** https://dashboard.render.com
2. **Click your service** (aquadrop)
3. **Click "Settings"** tab

### Step 2: Fix Root Directory

**CRITICAL:** Set **Root Directory** to:
- `.` (just a dot)
- OR leave it **COMPLETELY EMPTY**

**DO NOT** set it to `src` or any other value!

### Step 3: Fix Start Command

**Change Start Command to:**

```
node index.js
```

**NOT:** `npm start` or `cd server && npm start`

### Step 4: Fix Build Command

**Set Build Command to:**

```
cd client && npm install && npm run build && cd ../server && npm install --production
```

### Step 5: Save and Redeploy

1. **Click "Save Changes"** (bottom of page)
2. **Click "Manual Deploy"** → **"Deploy latest commit"**
3. **Wait 5-10 minutes**

---

## 🎯 Correct Render Settings

| Setting | Value |
|---------|-------|
| **Root Directory** | `.` (dot) OR **EMPTY** |
| **Build Command** | `cd client && npm install && npm run build && cd ../server && npm install --production` |
| **Start Command** | `node index.js` |
| **Runtime** | `Node` |

---

## 🔍 Why This Works

The error happens because:
- Render can't find `server` directory when using `cd server`
- The `index.js` at root handles the path correctly
- Using `node index.js` works from project root

**Solution:**
- Set Root Directory to `.` (project root)
- Use `node index.js` which handles paths correctly
- This works regardless of where Render runs it

---

## ✅ After Fix

1. **Save settings**
2. **Redeploy**
3. **Check logs** - should show: "Server running on port..."
4. **Access URL** - should work!

---

## 🆘 Still Not Working?

### Check Logs:

1. **Go to "Logs" tab**
2. **Look for** the actual error
3. **Check** what directory Render is using

### Alternative Start Command:

If `node index.js` doesn't work, try:

```
NODE_PATH=. node server/index.js
```

OR

```
bash -c "node server/index.js"
```

---

## 📝 What I Fixed

I've updated:
1. ✅ **index.js** - Now handles path changes correctly
2. ✅ **package.json** - Start script uses `node index.js`
3. ✅ **render.yaml** - Updated configuration

---

**Try the fix above - it should work now!**


