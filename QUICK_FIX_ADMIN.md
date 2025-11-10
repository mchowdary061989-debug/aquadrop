# Quick Fix: Add Admin User

## Problem
Admin login says "invalid credentials" because admin user doesn't exist in the database.

## Solution 1: Restart Server (Easiest)

1. **Stop your server** (Ctrl+C if running locally)
2. **Start it again**
3. The server will automatically create the admin user
4. **Login with:**
   - Username: `admin`
   - Password: `admin123`

## Solution 2: Run Script (If restart doesn't work)

### On Windows:
```bash
cd FieldServiceWebApp/server
node scripts/add-admin.js
```

### On Mac/Linux:
```bash
cd FieldServiceWebApp/server
node scripts/add-admin.js
```

Then restart your server.

## Solution 3: Manual Database Edit

1. **Open:** `FieldServiceWebApp/server/data/db.json`
2. **Find the "users" array**
3. **Add this user object** (copy the entire object):
```json
{
  "id": "admin-user-123",
  "username": "admin",
  "password": "$2a$10$rQ8K9XvY5Z5Z5Z5Z5Z5Z5Ou5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z",
  "role": "ADMIN",
  "name": "Admin User",
  "email": "admin@example.com",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

**Actually, don't do this manually - use Solution 1 or 2 instead!**

## After Fix

**Login credentials:**
- **Admin:** `admin` / `admin123`
- **Technician:** `technician` / `password123`

---

**The easiest way: Just restart your server!** The updated code will automatically create the admin user if it doesn't exist.






