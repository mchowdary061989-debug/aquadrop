# Quick Start Guide

## ✅ Installation Complete!

All dependencies have been installed. Now you can start the application.

## 🚀 Start the Application

From the `FieldServiceWebApp` directory, run:

```bash
npm run dev
```

This will start:
- **Backend server** on http://localhost:5000
- **Frontend app** on http://localhost:3000

## 🌐 Access the Application

1. Open your browser
2. Go to: **http://localhost:3000**
3. Login with:
   - **Username:** `technician`
   - **Password:** `password123`

## 📝 What You'll See

1. **Login Page** - Enter credentials
2. **Dashboard** - Two cards for navigation
3. **Customer List** - View all customers with status indicators
4. **Customer Profile** - View details and service history
5. **Service Form** - Create new service records
6. **Inventory** - Manage parts and stock

## 🎯 Test the App

- Login with test credentials
- View the sample customers (auto-created)
- View the sample parts (auto-created)
- Create a new service record
- Record inventory usage

## ⚠️ Troubleshooting

### Port already in use?
- Change port in `server/index.js` (line with PORT)
- Change port in `client/vite.config.js` (server.port)

### Can't login?
- Database auto-creates test user on first run
- Check server console for errors
- Make sure both servers are running

### Database errors?
- Delete `server/data/db.json` if it exists
- Restart the server (it will recreate the database)

## 🎉 You're Ready!

Just run `npm run dev` and open http://localhost:3000








