# Quick Zoho CRM Setup

## 🚀 Quick Setup (5 minutes)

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

**Use the Helper Script:**

1. **Run the script:**
   ```bash
   cd server
   node scripts/get-zoho-token.js
   ```

2. **Follow the prompts:**
   - Enter your Client ID
   - Enter your Client Secret
   - Press Enter for default redirect URI
   - Enter region (com/in/eu/com.au) or press Enter for default

3. **Authorize:**
   - The script will show you an authorization URL
   - **Open that URL in your browser**
   - Click "Accept" to authorize
   - You'll be redirected to a page with an error (that's OK!)
   - **Copy the `code=` value from the URL**

4. **Paste the code:**
   - Go back to the terminal
   - Paste the authorization code when prompted
   - The script will generate your refresh token
   - **Copy the refresh token**

### Step 3: Configure Environment

1. **Create `server/.env` file:**
   ```env
   ZOHO_CLIENT_ID=your_client_id_here
   ZOHO_CLIENT_SECRET=your_client_secret_here
   ZOHO_REFRESH_TOKEN=your_refresh_token_here
   ZOHO_API_DOMAIN=https://www.zohoapis.com
   ```

2. **For India region:** Use `ZOHO_API_DOMAIN=https://www.zohoapis.in`
3. **For Europe region:** Use `ZOHO_API_DOMAIN=https://www.zohoapis.eu`
4. **For Australia region:** Use `ZOHO_API_DOMAIN=https://www.zohoapis.com.au`

### Step 4: Test & Sync

1. **Start server:**
   ```bash
   npm run dev
   ```

2. **Go to:** http://localhost:3000/zoho/sync

3. **Click "Test Connection"** - Should show success

4. **Click "Sync Customers from Zoho"** - Customers will be imported!

## ✅ Done!

New customers from Zoho will now appear in your app automatically!

**Note:** Installation date = Customer creation date in Zoho

## Alternative: Manual Method

If the script doesn't work, use the manual method:

1. **Create authorization URL:**
   ```
   https://accounts.zoho.com/oauth/v2/auth?scope=ZohoCRM.modules.contacts.READ&client_id=YOUR_CLIENT_ID&response_type=code&access_type=offline&redirect_uri=http://localhost:5000/api/zoho/callback
   ```
   Replace `YOUR_CLIENT_ID` with your actual Client ID

2. **Open in browser** → Authorize → Copy the `code=` from redirect URL

3. **Get token using curl:**
   ```bash
   curl -X POST "https://accounts.zoho.com/oauth/v2/token?code=YOUR_CODE&client_id=YOUR_CLIENT_ID&client_secret=YOUR_CLIENT_SECRET&redirect_uri=http://localhost:5000/api/zoho/callback&grant_type=authorization_code"
   ```

4. **Copy the `refresh_token`** from the response

## 📖 Full Guide

See `ZOHO_SETUP_ALTERNATIVE.md` for detailed instructions and troubleshooting.

## 🆘 Troubleshooting

**"Invalid Grant" error?**
- Authorization code expires in 1 minute - generate a new one quickly
- Make sure redirect_uri matches exactly

**"Invalid Client" error?**
- Double-check Client ID and Client Secret
- Verify you're using the correct region endpoints

**Script not working?**
- Make sure you have Node.js installed
- Try the manual method above
- See `ZOHO_SETUP_ALTERNATIVE.md` for more options
