# PROSMART - Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites
- Node.js 14+
- MongoDB running locally or Atlas connection string
- Terminal/Command prompt

## 1️⃣ Install Dependencies

```bash
cd /Users/lylesmac/PROSMART
npm install
```

## 2️⃣ Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and set:
```
MONGO_URI=mongodb://127.0.0.1:27017/prosmart_estate
```

For **MongoDB Atlas** (cloud), use your connection string instead.

## 3️⃣ Start MongoDB

```bash
# macOS with Homebrew:
brew services start mongodb-community

# Or if you have docker:
docker run -d -p 27017:27017 --name mongodb mongo

# Or manually:
mongod
```

## 4️⃣ Import Listings

```bash
node server/scripts/importListings.js
```

You should see:
```
✓ Connected to MongoDB
✓ Found 150 listings in Excel
✓ Found 90+ image folders
✓ Successfully imported listings
```

## 5️⃣ Start the App

Open **two terminal windows**:

**Terminal 1 - Backend:**
```bash
node server/server.js
# You should see: "Server running on port 5000"
```

**Terminal 2 - Frontend:**
```bash
npm start  
# Browser opens to http://localhost:3000
```

## ✅ Done!

Visit http://localhost:3000 and:
- Browse listings at `/search`
- Login at `/login`
- Check API at http://localhost:5000/api/health

## Test Accounts

**Client:**
```
Email: client@prosmart.com
Pass: Client123!
```

**Owner:**
```
Email: owner@prosmart.com
Pass: Owner123!
```

**Admin:**
```
Email: admin@prosmart.com
Pass: Admin123!
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` again |
| MongoDB connection error | Check mongod is running; verify MONGO_URI in .env |
| Port 5000 in use | Kill process: `lsof -i :5000` then `kill -9 <PID>` |
| No listings showing | Run import script: `node server/scripts/importListings.js` |
| Images not loading | Check folder structure: `public/ProSmart Estate - Win Marketing/[LOCATION]/[UNIT]/` |

## Next Steps

- [Full Setup Guide](./SETUP_GUIDE.md)
- [API Documentation](./API.md)
- [Project Structure](./STRUCTURE.md)

---

Enjoy! 🎉
