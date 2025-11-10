# Installation Guide

## Step-by-Step Installation

### Step 1: Install Root Dependencies
```bash
cd FieldServiceWebApp
npm install
```

### Step 2: Install Server Dependencies
```bash
cd server
npm install
cd ..
```

### Step 3: Install Client Dependencies
```bash
cd client
npm install
cd ..
```

### Step 4: Run the Application
```bash
npm run dev
```

## OR Install All at Once

If the `install-all` script doesn't work, install manually:

```bash
# From FieldServiceWebApp directory
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
```

Then run:
```bash
npm run dev
```

## Troubleshooting

### If you get "vite not found" or "nodemon not found"
This means dependencies weren't installed. Run:
```bash
cd server
npm install
cd ../client
npm install
cd ..
```

### If you get port already in use errors
- Change port in `server/index.js` (line with PORT)
- Change port in `client/vite.config.js` (server.port)

### If database errors occur
- Delete `server/data/fieldservice.db` if it exists
- Restart the server (it will recreate the database)








