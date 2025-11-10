# Simple Zoho Setup Guide

## Quick Setup in 3 Steps

### Step 1: Get Zoho Credentials

1. Go to: **https://api-console.zoho.com/**
2. Click **"Add Client"** → **"Server-based Applications"**
3. Fill in:
   - **Client Name:** Field Service App
   - **Homepage URL:** http://localhost:3000
   - **Redirect URI:** http://localhost:5000/api/zoho/callback
4. Click **"Create"**
5. Copy **Client ID** and **Client Secret**

### Step 2: Get Refresh Token (Easiest Method)

**Option A: Use the Helper Script**
```bash
cd server
node scripts/get-zoho-token.js
```
Follow the prompts - it will guide you through the process!

**Option B: Manual Method**

1. **Create this URL** (replace YOUR_CLIENT_ID):
   ```
   https://accounts.zoho.com/oauth/v2/auth?scope=ZohoCRM.modules.contacts.READ&client_id=YOUR_CLIENT_ID&response_type=code&access_type=offline&redirect_uri=http://localhost:5000/api/zoho/callback
   ```

2. **Open URL in browser** → Authorize → You'll be redirected

3. **Copy the code** from the URL (the `code=` parameter)

4. **Get refresh token** using this command (replace placeholders):
   ```bash
   curl -X POST "https://accounts.zoho.com/oauth/v2/token?code=YOUR_CODE&client_id=YOUR_CLIENT_ID&client_secret=YOUR_CLIENT_SECRET&redirect_uri=http://localhost:5000/api/zoho/callback&grant_type=authorization_code"
   ```

5. **Copy the `refresh_token`** from the response

### Step 3: Configure

1. Create `server/.env` file:
   ```env
   ZOHO_CLIENT_ID=your_client_id_here
   ZOHO_CLIENT_SECRET=your_client_secret_here
   ZOHO_REFRESH_TOKEN=your_refresh_token_here
   ZOHO_API_DOMAIN=https://www.zohoapis.com
   ```

2. Restart server: `npm run dev`

3. Go to: http://localhost:3000/zoho/sync

4. Click "Sync Customers from Zoho"

## ✅ Done!

Your Zoho customers will now sync automatically!

## For India/Europe/Australia

If you're using Zoho India/Europe/Australia, change the URLs:
- **India:** Use `accounts.zoho.in` and `zohoapis.in`
- **Europe:** Use `accounts.zoho.eu` and `zohoapis.eu`
- **Australia:** Use `accounts.zoho.com.au` and `zohoapis.com.au`

## Troubleshooting

**"Invalid Grant" error?**
- Authorization code expires quickly - generate a new one
- Make sure redirect_uri matches exactly

**"Invalid Client" error?**
- Check Client ID and Client Secret are correct
- Verify you're using the right region

**Need more help?**
- See `ZOHO_SETUP_ALTERNATIVE.md` for detailed methods
- Check Zoho API docs: https://www.zoho.com/crm/developer/docs/








