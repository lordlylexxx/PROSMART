# PROSMART - Troubleshooting Guide

## Common Issues & Solutions

---

## Installation & Setup

### ❌ "npm install" fails

**Symptoms:**
```
ERR! 404 Not Found
ERR! 404 This package name is not valid
```

**Solutions:**
1. Clear npm cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

2. Check Node version (need 14+):
```bash
node --version
npm --version
```

3. Use different npm registry:
```bash
npm config set registry https://registry.npmjs.org/
npm install
```

---

### ❌ Port 5000 already in use

**Symptoms:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**

**macOS/Linux:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change port in .env
PORT=5001
```

**Windows:**
```bash
# Find process
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F

# Or change port in .env
PORT=5001
```

---

## Database Connection

### ❌ "MongoDB connection refused"

**Symptoms:**
```
MongooseError: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**

1. **Start MongoDB:**

```bash
# macOS (Homebrew):
brew services start mongodb-community

# Check if running:
brew services list | grep mongodb

# Stop if needed:
brew services stop mongodb-community
```

2. **Verify connection string in .env:**
```
# Local MongoDB
MONGO_URI=mongodb://127.0.0.1:27017/prosmart_estate

# MongoDB Atlas (cloud)
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/prosmart_estate?retryWrites=true&w=majority
```

3. **Test connection:**
```bash
mongosh
# Or older version:
mongo
```

---

### ❌ "Authentication failed for MongoDB Atlas"

**Symptoms:**
```
MongoAuthenticationError: Authentication failed
```

**Solutions:**

1. Check username and password in connection string (no special chars without encoding)
2. URL encode special characters:
   - `@` → `%40`
   - `:` → `%3A`
   - `!` → `%21`
3. Whitelist IP in MongoDB Atlas:
   - Go to Network Access
   - Add IP address 0.0.0.0/0 for development (NOT for production)
4. Use correct database name in URI

---

### ❌ "Existing listings not showing after import"

**Symptoms:**
```
No listings on /search page
```

**Solutions:**

1. Run import script again:
```bash
node server/scripts/importListings.js
```

2. Check database has listings:
```bash
mongosh
use prosmart_estate
db.listings.countDocuments()
```

3. Verify status is "approved":
```bash
db.listings.find({ status: "approved" }).count()
```

4. Clear browser cache:
   - Dev Tools > Application > Clear Storage
   - Or Ctrl+Shift+Delete

---

## Frontend Issues

### ❌ Blank page or "Cannot GET /"

**Symptoms:**
```
White page, nothing loads
React app doesn't start
```

**Solutions:**

1. Start frontend correctly:
```bash
cd /Users/lylesmac/PROSMART
npm start
```

2. Check if port 3000 is in use:
```bash
lsof -i :3000
# Kill if needed:
kill -9 <PID>
```

3. Clear React cache:
```bash
rm -rf node_modules/.cache
npm start
```

4. Check for JS errors:
   - Open DevTools (F12)
   - Check Console tab
   - Look for red errors

---

### ❌ "Cannot POST /api/bookings" or 401 Unauthorized

**Symptoms:**
```
POST http://localhost:3000/api/bookings 401 (Unauthorized)
```

**Solutions:**

1. Verify user is logged in:
```javascript
// In browser console:
localStorage.getItem('prosmart_token')
// Should return a long JWT string
```

2. Login again:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"client@prosmart.com","password":"Client123!"}'
```

3. Check JWT token expiration:
```bash
# Decode token at jwt.io
# Verify exp time is in future
```

4. Verify backend is running:
```bash
curl http://localhost:5000/api/health
# Should return: {"status":"ok","message":"PROSMART API is running"}
```

---

### ❌ "Images not displaying" on property detail page

**Symptoms:**
```
Broken image icons
Images folder empty
```

**Solutions:**

1. Verify folder structure exists:
```bash
ls -la /Users/lylesmac/PROSMART/public/
# Should show: ProSmart Estate - Win Marketing

ls -la /Users/lylesmac/PROSMART/public/ProSmart\ Estate\ -\ Win\ Marketing/
# Should show: MAKATI, PARANAQUE, PASAY, TAGUIG, etc.
```

2. Check image paths in database:
```bash
mongosh
use prosmart_estate
db.listings.findOne({ images: { $exists: true } })

# Check "images" array contains valid paths:
# ProSmart Estate - Win Marketing/MAKATI/100 WEST - 2BR 33k/image.jpg
```

3. Verify images exist:
```bash
ls /Users/lylesmac/PROSMART/public/'ProSmart Estate - Win Marketing'/MAKATI/
```

4. Re-import with fresh mapping:
```bash
# Backup current listings (optional)
mongosh
use prosmart_estate
db.listings.deleteMany({})

# Re-import
node server/scripts/importListings.js
```

---

### ❌ Filter/search not working

**Symptoms:**
```
Filters don't reduce results
Search returns nothing
```

**Solutions:**

1. Verify data in database:
```bash
db.listings.find({ location: "Makati" }).count()
db.listings.find({ type: "2BR" }).count()
```

2. Check location spelling:
```bash
db.listings.distinct("location")
# Should show: Makati, Paranaque, Pasay, Taguig, Ortigas, Mandaluyong
```

3. Clear browser cache and reload

4. Check browser console for errors (F12)

---

## Backend Issues

### ❌ "Cannot find module 'express'"

**Symptoms:**
```
Error: Cannot find module 'express'
require() of ES Module /path/to/server.js not supported
```

**Solutions:**

1. Install dependencies:
```bash
npm install
```

2. Check package.json has dependencies:
```bash
cat /Users/lylesmac/PROSMART/package.json | grep -A 10 dependencies
```

3. Reinstall from scratch:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

### ❌ "SyntaxError: Unexpected token"

**Symptoms:**
```
SyntaxError: Unexpected token } in JSON at position X
```

**Solutions:**

1. Check JSON files are valid:
   - package.json
   - .env file (should NOT be JSON)

2. Fix JSON syntax:
```bash
# Validate JSON
npx jsonlint package.json
```

3. Check for trailing commas in JSON

---

### ❌ Booking submission fails silently

**Symptoms:**
```
Click submit, nothing happens
Network request shows 500 error
```

**Solutions:**

1. Check backend logs:
```bash
# Look at terminal where you ran: node server/server.js
# Should show error message
```

2. Verify listing exists:
```bash
# Get listing ID from network tab (in DevTools)
mongosh
use prosmart_estate
db.listings.findById(ObjectId("..."))
```

3. Verify status is "approved":
```bash
db.listings.find({ _id: ObjectId("..."), status: "approved" })
```

4. Check for duplicate bookings:
```bash
db.viewingbookings.find({
  listing: ObjectId("..."),
  viewingDate: ISODate("2024-02-25"),
  viewingTime: "10:00 AM"
})
# Should return 0 or 1 depending on if booking exists
```

---

## Performance Issues

### ❌ App is slow/laggy

**Symptoms:**
```
Listings page takes 10+ seconds
Typing search is delayed
```

**Solutions:**

1. Check network requests (DevTools > Network):
   - Should be under 1 second each
   - If slow, MongoDB might be the issue

2. Check database indexes:
```bash
use prosmart_estate
db.listings.getIndexes()

# Create missing indexes:
db.listings.createIndex({ title: "text", location: "text" })
db.listings.createIndex({ status: 1 })
```

3. Increase MongoDB memory:
```bash
# Stop MongoDB
brew services stop mongodb-community

# Increase memory in MongoDB config
# Edit /usr/local/etc/mongod.conf

# Restart:
brew services start mongodb-community
```

---

## Testing Endpoints

### Quick API Test

```bash
# 1. Register new client
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test User",
    "email":"test@test.com",
    "password":"test123",
    "phone":"09123456789",
    "role":"client"
  }'

# 2. Get listings  
curl http://localhost:5000/api/listings

# 3. Check health
curl http://localhost:5000/api/health
```

---

## Enable Debug Logging

### Backend Debug

```bash
# Run server with debug info
DEBUG=prosmart:* node server/server.js

# Or for MongoDB:
DEBUG=mongodb:* node server/server.js

# Or both:
DEBUG=* node server/server.js
```

### Frontend Debug

```bash
# Enable React DevTools
npm start -- --sourcemap

# Or in browser console:
localStorage.debug = '*'
```

---

## Completely Reset Everything

```bash
# Stop all services
brew services stop mongodb-community

# Delete database
rm -rf /usr/local/var/mongodb/

# Delete all dependencies
rm -rf /Users/lylesmac/PROSMART/node_modules
rm /Users/lylesmac/PROSMART/package-lock.json

# Start fresh
cd /Users/lylesmac/PROSMART
npm install

# Restart MongoDB
brew services start mongodb-community

# Import listings
node server/scripts/importListings.js

# Start app
# Terminal 1: node server/server.js
# Terminal 2: npm start
```

---

## Still Having Issues?

1. Check application logs:
   - Backend terminal output
   - Browser DevTools (F12)
   - MongoDB logs

2. Verify configuration:
   - `.env` file exists and readable
   - `MONGO_URI` is correct
   - Ports 3000 and 5000 are free

3. Try test accounts:
```
admin@prosmart.com / Admin123!
client@prosmart.com / Client123!
```

4. Check GitHub issues: [project repo]

5. Review SETUP_GUIDE.md for detailed instructions

---

**Last Updated:** February 2026
