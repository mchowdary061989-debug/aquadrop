# Zoho CRM Integration Setup - Alternative Methods

Since the OAuth Playground may not be available, here are alternative methods to get your Zoho refresh token.

## Method 1: Using the Helper Script (Recommended)

We've created a helper script to make this easier:

1. **Run the script:**
   ```bash
   cd server
   node scripts/get-zoho-token.js
   ```

2. **Follow the prompts:**
   - Enter your Client ID
   - Enter your Client Secret
   - Enter Redirect URI (or press Enter for default)
   - Enter region (com/in/eu/com.au)

3. **Authorize the application:**
   - The script will show you an authorization URL
   - Open it in your browser
   - Authorize the application
   - Copy the authorization code from the redirect URL

4. **Get your tokens:**
   - Paste the authorization code when prompted
   - The script will generate your refresh token
   - Copy the values to your `.env` file

## Method 2: Manual Authorization URL

1. **Get your Client ID and Client Secret** from https://api-console.zoho.com/

2. **Create the authorization URL:**
   ```
   https://accounts.zoho.com/oauth/v2/auth?scope=ZohoCRM.modules.contacts.READ&client_id=YOUR_CLIENT_ID&response_type=code&access_type=offline&redirect_uri=http://localhost:5000/api/zoho/callback
   ```
   Replace `YOUR_CLIENT_ID` with your actual Client ID

3. **Open the URL in your browser** and authorize

4. **Copy the authorization code** from the redirect URL:
   ```
   http://localhost:5000/api/zoho/callback?code=AUTHORIZATION_CODE&location=...
   ```

5. **Exchange code for token using curl:**
   ```bash
   curl -X POST "https://accounts.zoho.com/oauth/v2/token?code=AUTHORIZATION_CODE&client_id=YOUR_CLIENT_ID&client_secret=YOUR_CLIENT_SECRET&redirect_uri=http://localhost:5000/api/zoho/callback&grant_type=authorization_code"
   ```

6. **Save the refresh_token** from the response

## Method 3: Using Postman

1. **Create a new POST request:**
   - URL: `https://accounts.zoho.com/oauth/v2/token`
   - Method: POST

2. **Add query parameters:**
   - `code`: Your authorization code (from step above)
   - `client_id`: Your Client ID
   - `client_secret`: Your Client Secret
   - `redirect_uri`: http://localhost:5000/api/zoho/callback
   - `grant_type`: authorization_code

3. **Send the request** and copy the `refresh_token` from the response

## Method 4: Using Browser Console

1. **Get authorization code** (follow Method 2, steps 1-4)

2. **Open browser console** (F12)

3. **Run this JavaScript:**
   ```javascript
   fetch('https://accounts.zoho.com/oauth/v2/token?code=YOUR_AUTH_CODE&client_id=YOUR_CLIENT_ID&client_secret=YOUR_CLIENT_SECRET&redirect_uri=http://localhost:5000/api/zoho/callback&grant_type=authorization_code', {
     method: 'POST'
   })
   .then(res => res.json())
   .then(data => {
     console.log('Refresh Token:', data.refresh_token);
     console.log('Access Token:', data.access_token);
   });
   ```

4. **Copy the refresh_token** from the console

## Step-by-Step: Getting Client ID and Client Secret

1. **Go to Zoho API Console:**
   - Visit: https://api-console.zoho.com/
   - Sign in with your Zoho account

2. **Create a new client:**
   - Click "Add Client" or "Create"
   - Select "Server-based Applications"
   - Fill in:
     - **Client Name:** Field Service App
     - **Homepage URL:** http://localhost:3000
     - **Authorized Redirect URIs:** 
       - http://localhost:5000/api/zoho/callback
       - http://localhost:3000 (optional)

3. **Save and copy credentials:**
   - Copy the **Client ID**
   - Copy the **Client Secret**
   - Save these securely

## For Different Zoho Regions

### India (zoho.in)
- Authorization URL: `https://accounts.zoho.in/oauth/v2/auth?...`
- Token URL: `https://accounts.zoho.in/oauth/v2/token`
- API Domain: `https://www.zohoapis.in`

### Europe (zoho.eu)
- Authorization URL: `https://accounts.zoho.eu/oauth/v2/auth?...`
- Token URL: `https://accounts.zoho.eu/oauth/v2/token`
- API Domain: `https://www.zohoapis.eu`

### Australia (zoho.com.au)
- Authorization URL: `https://accounts.zoho.com.au/oauth/v2/auth?...`
- Token URL: `https://accounts.zoho.com.au/oauth/v2/token`
- API Domain: `https://www.zohoapis.com.au`

### United States (default)
- Authorization URL: `https://accounts.zoho.com/oauth/v2/auth?...`
- Token URL: `https://accounts.zoho.com/oauth/v2/token`
- API Domain: `https://www.zohoapis.com`

## Common Issues

### "Invalid Grant" Error
- Make sure you're using the correct authorization code
- The code expires after a few minutes, generate a new one
- Check that redirect_uri matches exactly

### "Invalid Client" Error
- Verify your Client ID and Client Secret are correct
- Make sure you're using the right region endpoints

### "Redirect URI Mismatch" Error
- The redirect URI in the authorization URL must match exactly with what's registered in Zoho
- Check for trailing slashes, http vs https, etc.

## Quick Test

After setting up, test the connection:

1. **Start your server:**
   ```bash
   npm run dev
   ```

2. **Go to:** http://localhost:3000/zoho/sync

3. **Click "Test Connection"**

4. **If successful, click "Sync Customers from Zoho"**

## Next Steps

Once you have the refresh token:

1. Add it to `server/.env`:
   ```env
   ZOHO_CLIENT_ID=your_client_id
   ZOHO_CLIENT_SECRET=your_client_secret
   ZOHO_REFRESH_TOKEN=your_refresh_token
   ZOHO_API_DOMAIN=https://www.zohoapis.com
   ```

2. Restart your server

3. Test the connection

4. Sync customers!

## Need Help?

If you're still having issues:
1. Check Zoho API documentation: https://www.zoho.com/crm/developer/docs/api/v2/oauth-overview.html
2. Verify your Zoho CRM account has API access enabled
3. Check that you have the necessary permissions in Zoho CRM
4. Make sure the Contacts module is accessible in your Zoho CRM








