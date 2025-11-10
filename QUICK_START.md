# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd FieldServiceWebApp
npm run install-all
```

### Step 2: Start the Application
```bash
npm run dev
```

### Step 3: Open in Browser
```
Frontend: http://localhost:3000
Backend API: http://localhost:5000
```

## 🔑 Login Credentials
- **Username:** `technician`
- **Password:** `password123`

## 📱 What You'll See

1. **Login Page** - Enter credentials
2. **Dashboard** - Two cards:
   - Customer's Service
   - Inventory
3. **Customer List** - View all customers with status indicators
4. **Customer Profile** - View details, service history, location
5. **Service Form** - Create new service records
6. **Inventory** - Manage parts and stock

## 🎯 Quick Test

1. Login with test credentials
2. Click "Customer's Service" → View customers
3. Click a customer → View profile
4. Click "New Service" → Create service record
5. Click "Inventory" → View parts
6. Record inventory usage

## ⚙️ Configuration

### Environment Variables (Optional)
Create `server/.env`:
```env
PORT=5000
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### Google Maps (Optional)
To enable maps, add your API key in the CustomerProfile component.

## 🐛 Troubleshooting

### Port 3000 or 5000 already in use?
- Change ports in `client/vite.config.js` and `server/index.js`

### Database errors?
- Delete `server/data/fieldservice.db` and restart

### Can't login?
- Database auto-creates test user on first run
- Check server console for errors

## 📚 Next Steps

- Add your own customers and parts
- Configure backend API URL
- Set up Zoho CRM integration
- Deploy to production

## 💡 Tips

- The app works offline (data stored in SQLite)
- All API calls use JWT authentication
- Database is automatically initialized
- Test data is created on first run

---

**Ready to go!** Just run `npm run dev` and open http://localhost:3000 🎉

