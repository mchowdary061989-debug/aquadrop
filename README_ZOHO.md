# Zoho CRM Integration - Quick Reference

## 🎯 What You Need

1. **Zoho API Client** (from https://api-console.zoho.com/)
   - Client ID
   - Client Secret

2. **Refresh Token** (generated using helper script)

3. **Environment Variables** (in `server/.env`)

## 🚀 Quick Start

### Method 1: Use Helper Script (Easiest)

```bash
cd server
node scripts/get-zoho-token.js
```

Follow the prompts - it's that simple!

### Method 2: Manual Authorization

1. **Get authorization code:**
   - Open this URL (replace YOUR_CLIENT_ID):
   ```
   https://accounts.zoho.com/oauth/v2/auth?scope=ZohoCRM.modules.contacts.READ&client_id=YOUR_CLIENT_ID&response_type=code&access_type=offline&redirect_uri=http://localhost:5000/api/zoho/callback
   ```
   - Authorize → Copy `code=` from redirect URL

2. **Get refresh token:**
   ```bash
   curl -X POST "https://accounts.zoho.com/oauth/v2/token?code=YOUR_CODE&client_id=YOUR_CLIENT_ID&client_secret=YOUR_CLIENT_SECRET&redirect_uri=http://localhost:5000/api/zoho/callback&grant_type=authorization_code"
   ```

3. **Copy refresh_token** from response

## 📝 Configuration

Add to `server/.env`:
```env
ZOHO_CLIENT_ID=your_client_id
ZOHO_CLIENT_SECRET=your_client_secret
ZOHO_REFRESH_TOKEN=your_refresh_token
ZOHO_API_DOMAIN=https://www.zohoapis.com
```

## ✅ Test

1. Go to: http://localhost:3000/zoho/sync
2. Click "Test Connection"
3. Click "Sync Customers from Zoho"

## 📚 Documentation

- **Quick Setup:** `ZOHO_SETUP_SIMPLE.md`
- **Alternative Methods:** `ZOHO_SETUP_ALTERNATIVE.md`
- **Full Guide:** `ZOHO_SETUP.md`

## 🔧 Helper Script

The helper script (`server/scripts/get-zoho-token.js`) makes it easy:
- Interactive prompts
- Handles all the OAuth flow
- Shows you exactly what to do
- Generates the `.env` values for you

Just run: `node scripts/get-zoho-token.js`








