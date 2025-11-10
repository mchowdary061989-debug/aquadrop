# Zoho CRM Integration Setup Guide

This guide will help you set up Zoho CRM integration to automatically sync customers from Zoho to your Field Service App.

## Prerequisites

1. A Zoho CRM account
2. Access to Zoho Developer Console
3. Admin access to your Zoho CRM organization

## Step 1: Create a Zoho API Client

1. **Go to Zoho Developer Console**
   - Visit: https://api-console.zoho.com/
   - Sign in with your Zoho account

2. **Create a New Client**
   - Click "Add Client"
   - Select "Server-based Applications"
   - Fill in the details:
     - **Client Name:** Field Service App
     - **Homepage URL:** http://localhost:3000 (or your app URL)
     - **Authorized Redirect URIs:** http://localhost:5000/api/zoho/callback
   - Click "Create"

3. **Get Your Credentials**
   - Copy the **Client ID** and **Client Secret**
   - Save these for later use

## Step 2: Generate Refresh Token

### Option A: Using the Helper Script (Recommended)

1. **Run the helper script:**
   ```bash
   cd server
   node scripts/get-zoho-token.js
   ```

2. **Follow the prompts:**
   - Enter your Client ID and Client Secret
   - The script will generate an authorization URL
   - Open the URL in your browser and authorize
   - Copy the authorization code from the redirect URL
   - Paste it back into the script
   - The script will generate your refresh token

3. **Copy the refresh token** from the script output

### Option B: Using Authorization URL

1. **Create Authorization URL**
   ```
   https://accounts.zoho.com/oauth/v2/auth?scope=ZohoCRM.modules.contacts.READ&client_id=YOUR_CLIENT_ID&response_type=code&access_type=offline&redirect_uri=http://localhost:5000/api/zoho/callback
   ```
   Replace `YOUR_CLIENT_ID` with your actual Client ID

2. **Authorize and Get Code**
   - Open the URL in your browser
   - Authorize the application
   - Copy the authorization code from the redirect URL

3. **Exchange Code for Refresh Token**
   ```bash
   curl -X POST "https://accounts.zoho.com/oauth/v2/token?code=AUTHORIZATION_CODE&client_id=YOUR_CLIENT_ID&client_secret=YOUR_CLIENT_SECRET&redirect_uri=http://localhost:5000/api/zoho/callback&grant_type=authorization_code"
   ```
   Replace the placeholders with your actual values

4. **Save the Refresh Token**
   - From the response, copy the `refresh_token`
   - This is what you'll use in your application

## Step 3: Configure Environment Variables

1. **Create/Edit `.env` file in the `server` directory**

2. **Add the following variables:**
   ```env
   ZOHO_CLIENT_ID=your_client_id_here
   ZOHO_CLIENT_SECRET=your_client_secret_here
   ZOHO_REFRESH_TOKEN=your_refresh_token_here
   ZOHO_API_DOMAIN=https://www.zohoapis.com
   ```

   **Note:** 
   - For India region: Use `https://www.zohoapis.in`
   - For Europe region: Use `https://www.zohoapis.eu`
   - For Australia region: Use `https://www.zohoapis.com.au`

3. **Save the file**

## Step 4: Test the Connection

1. **Start your server:**
   ```bash
   cd server
   npm run dev
   ```

2. **Test the connection:**
   - Go to: http://localhost:3000/zoho/sync
   - Click "Test Connection"
   - You should see a success message with the number of contacts found

## Step 5: Sync Customers

1. **Manual Sync**
   - Go to: http://localhost:3000/zoho/sync
   - Click "Sync Customers from Zoho"
   - Wait for the sync to complete
   - Check the Customers page to see imported customers

2. **Automatic Sync (Optional)**
   - You can set up a cron job or scheduled task to run sync periodically
   - Or add a sync button in the dashboard

## Field Mapping

The following Zoho CRM fields are mapped to the Field Service App:

| Zoho Field | Field Service Field | Notes |
|------------|---------------------|-------|
| First_Name + Last_Name or Full_Name | name | Customer name |
| Phone or Mobile | phone | Phone number |
| Email | email | Email address |
| Mailing_Street, City, State, Country, Zip | address | Combined address |
| Created_Time | installation_date | When customer was created in Zoho |
| id | zoho_id | Zoho customer ID for tracking |

## Customizing Field Mapping

If your Zoho CRM uses different field names, edit the `mapZohoContactToCustomer` function in `server/routes/zoho.js`:

```javascript
function mapZohoContactToCustomer(zohoContact) {
  return {
    zoho_id: zohoContact.id,
    name: zohoContact.Your_Custom_Name_Field || '',
    phone: zohoContact.Your_Custom_Phone_Field || '',
    // ... adjust field names as needed
  };
}
```

## Using Different Zoho Modules

By default, the integration uses the `Contacts` module. To use a different module (e.g., `Leads`, `Accounts`), edit the `fetchZohoCustomers` function:

```javascript
const module = 'Leads'; // or 'Accounts', 'Contacts', etc.
const response = await axios.get(`${ZOHO_API_DOMAIN}/crm/v2/${module}`, {
  // ...
});
```

## Troubleshooting

### Error: "Failed to get Zoho access token"
- Check that your Client ID, Client Secret, and Refresh Token are correct
- Verify the ZOHO_API_DOMAIN matches your Zoho region
- Ensure the refresh token hasn't expired

### Error: "Failed to fetch customers from Zoho"
- Check that the required scopes are granted
- Verify you have access to the Contacts module in Zoho CRM
- Check Zoho API limits (free accounts have rate limits)

### No customers synced
- Verify you have contacts in your Zoho CRM
- Check the module name (Contacts, Leads, etc.)
- Check the field mapping in the code

### Customers not updating
- The sync matches customers by Zoho ID
- If a customer doesn't have a Zoho ID, it won't update existing records
- Delete and re-sync if needed

## API Rate Limits

Zoho CRM has API rate limits:
- **Free accounts:** 10,000 API calls per day
- **Paid accounts:** Higher limits based on plan

The sync process makes:
- 1 call to get access token
- 1 call per sync to fetch contacts
- Total: ~2 API calls per sync

## Security Notes

1. **Never commit `.env` file to version control**
2. **Keep your Client Secret and Refresh Token secure**
3. **Use environment variables for all sensitive data**
4. **Rotate refresh tokens periodically**
5. **Use HTTPS in production**

## Support

For Zoho API documentation, visit:
- https://www.zoho.com/crm/developer/docs/api/v2/

For Zoho OAuth documentation, visit:
- https://www.zoho.com/crm/developer/docs/api/v2/oauth-overview.html

## Next Steps

1. Set up automatic sync (cron job or scheduled task)
2. Add sync notifications
3. Customize field mapping for your Zoho setup
4. Add support for multiple Zoho modules
5. Add two-way sync (sync changes back to Zoho)

