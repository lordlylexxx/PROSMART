# PROSMART - Real Estate Management System

A modern MERN stack (MongoDB, Express, React, Node.js) application for managing condo listings, viewings, and client interactions in the Philippines.

## Features

- **Property Listings Management**: Browse and manage approved condo units
- **Viewing Bookings**: Schedule property viewings with calendar integration
- **Role-Based Access Control**: Admin, Owner, and Client roles
- **Responsive Design**: Mobile-first responsive design for all devices
- **Excel Import**: Bulk import listings from Excel file with automatic image mapping
- **Dynamic Image Gallery**: Automatically load images from folder structure

## Project Structure

```
PROSMART/
├── public/                      # Static files & images
│   ├── index.html
│   ├── mainlogo.jpg            # Navbar logo
│   ├── sublogo.jpg             # Login/footer logo
│   ├── PROPERTY LISTINGS 2026.xlsx
│   └── ProSmart Estate - Win Marketing/
│       ├── MAKATI/
│       ├── PARANAQUE/
│       ├── PASAY/
│       ├── TAGUIG/
│       ├── ORTIGAS/
│       └── MANDALUYONG/
├── server/                      # Backend (Node.js + Express)
│   ├── server.js               # Main server file
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js             # User model (Admin, Owner, Client)
│   │   ├── Listing.js          # Property listing model
│   │   └── ViewingBooking.js   # Viewing booking model
│   ├── controllers/            # Route handlers
│   │   ├── authController.js
│   │   ├── listingController.js
│   │   └── bookingController.js
│   ├── middleware/
│   │   └── auth.js             # JWT verification & role check
│   ├── routes/                 # API routes
│   │   ├── auth.js
│   │   ├── listings.js
│   │   └── bookings.js
│   └── scripts/
│       └── importListings.js   # Excel import script
├── src/                         # Frontend (React)
│   ├── App.js                  # Main app component
│   ├── index.js
│   ├── index.css
│   ├── context/                # React contexts
│   │   ├── AuthContext.js      # Authentication state
│   │   └── DataContext.js      # Data fetch & state management
│   ├── components/
│   │   └── common/
│   │       ├── Navbar.js
│   │       └── ProtectedRoute.js
│   └── pages/
│       ├── public/             # Public pages (no auth required)
│       │   ├── LandingPage.js
│       │   ├── LoginPage.js
│       │   └── RegisterPage.js
│       ├── client/             # Client pages (auth required)
│       │   ├── ClientDashboard.js
│       │   ├── SearchResultsPage.js
│       │   ├── UnitDetailPage.js
│       │   └── ClientBookingsPage.js
│       ├── admin/              # Admin pages (admin only)
│       │   ├── AdminDashboard.js
│       │   ├── BookingManagementPage.js
│       │   └── UnitApprovalPage.js
│       └── owner/              # Owner pages (owner only)
│           └── OwnerDashboard.js
├── .env                        # Environment variables (DO NOT COMMIT)
├── .env.example                # Example env file
├── .gitignore
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- **Node.js** 14+ and npm 6+
- **MongoDB** Community Server or Atlas cloud database
- **Git**

### Step 1: Clone & Install Dependencies

```bash
cd /Users/lylesmac/PROSMART

# Install dependencies (both frontend & backend)
npm install

# Backend dependencies are included via package.json script
# Make sure you have express, mongoose, bcryptjs, jsonwebtoken installed
```

### Step 2: Configure Environment

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your settings:
```dotenv
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/prosmart_estate
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```

### Step 3: Set Up MongoDB

**Option A: Local MongoDB**
```bash
# On macOS with Homebrew:
brew services start mongodb-community

# Verify it's running:
mongosh
```

**Option B: MongoDB Atlas (Cloud)**
- Create account at [mongodb.com](https://www.mongodb.com/cloud/atlas)
- Create a cluster and get connection string
- Update `MONGO_URI` in `.env`

### Step 4: Import Listings from Excel

Before starting the app, import properties from the Excel file:

```bash
# In one terminal, keep MongoDB running
mongod

# In another terminal, run import script:
cd /Users/lylesmac/PROSMART
node server/scripts/importListings.js
```

Expected output:
```
Connected to MongoDB
Found 150 listings in Excel file
Found 45 unit folders with images
Locations with images: Makati, Paranaque, Pasay, Taguig, Ortigas, Mandaluyong
New listings imported: 150
Listings with images: 135
Coverage: 90%
```

### Step 5: Start the Application

```bash
cd /Users/lylesmac/PROSMART

# Terminal 1: Start Backend Server
npm run start:server
# or: node server/server.js
# Should see: "Server running on port 5000"

# Terminal 2: Start Frontend (React)
npm start
# Should see: "webpack compiled... ready on http://localhost:3000"
```

### Step 6: Verify Everything Works

1. Open browser: http://localhost:3000
2. Check API health: http://localhost:5000/api/health
3. View listings: http://localhost:3000/search
4. Test login

## Default Test Accounts

After importing the Excel file, create test users:

### Admin Account
```
Email: admin@prosmart.com
Password: Admin123!
```

### Client Account  
```
Email: client@prosmart.com
Password: Client123!
```

### Owner Account
```
Email: owner@prosmart.com
Password: Owner123!
```

**To create these accounts**, use the /register endpoint or register through UI.

## API Endpoints

### Public (No Auth Required)
- `GET /api/listings` - Get all approved listings
- `GET /api/listings/:id` - Get single listing details  
- `GET /api/health` - Health check

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Bookings (Client)
- `POST /api/bookings` - Create viewing booking
- `GET /api/bookings/my-bookings` - Get my bookings

### Bookings (Admin)
- `GET /api/bookings/admin/all` - Get all bookings
- `PUT /api/bookings/admin/:id/status` - Approve/reject booking

## Features Overview

### Public Browsing
- View all approved listings without login
- Filter by location, price, type
- View unit details and gallery
- Search functionality

### Client Features
- Create account and login
- Book/schedule viewings
- View booking status
- Manage profile

### Admin Features
- View all bookings
- Approve/reject viewing requests
- View booking analytics
- Manage listings approval

### Owner Features
- Submit property listings
- View listing status
- Track bookings for properties

## Locations Supported

- **Makati** - Metro Manila CBD
- **Paranaque** - South Metro Manila
- **Pasay** - Metro Manila
- **Taguig** - BGC & Bonifacio Global City
- **Ortigas** - East Metro Manila
- **Mandaluyong** - East Metro Manila

## Technology Stack

**Frontend:**
- React 18.2
- React Router v6
- CSS3 Grid & Flexbox
- Fetch API for HTTP requests

**Backend:**
- Node.js + Express 5
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- Bcryptjs for password hashing

**Supporting Libraries:**
- XLSX for Excel parsing
- CORS for cross-origin requests
- Dotenv for environment management

## Development Tips

### Add New Listing Manually
```javascript
// Through MongoDB Compass:
db.listings.insertOne({
  title: "Sample Unit - 1001",
  location: "Makati",
  price: 35000,
  type: "2BR",
  bedrooms: 2,
  status: "approved",
  availability: "available",
  area: "65",
  owner: ObjectId("..."),
  images: ["path/to/image.jpg"]
})
```

### Debug Backend
```bash
# Add debug logs
NODE_DEBUG=mongodb node server/server.js

# Check API responses
curl http://localhost:5000/api/listings
```

### Reset Database
```bash
# Delete all listings (MongoDB Compass)
db.listings.deleteMany({})

# Re-import from Excel
node server/scripts/importListings.js
```

## Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
npm install  # Install all dependencies
```

### Issue: "MongoDB connection refused"
**Solution:**
```bash
# Start MongoDB service
mongod
# OR for Homebrew: brew services start mongodb-community
```

### Issue: "Images not displaying"
**Solution:**
- Verify folder structure matches exactly
- Check `PUBLIC_URL` in .env if using custom domain
- Images must be in: `public/ProSmart Estate - Win Marketing/[LOCATION]/[UNIT_NAME]/`

### Issue: "Booking API returns 401"
**Solution:**
- Check token in localStorage
- Verify JWT_SECRET matches between frontend and backend
- Test login again to get fresh token

## Future Enhancements

- [ ] Google OAuth integration
- [ ] Email notifications
- [ ] SMS reminders for viewings
- [ ] Property owner documents verification
- [ ] Analytics dashboard with charts
- [ ] PDF contract generation
- [ ] Payment integration
- [ ] Ratings & reviews system
- [ ] Chat/messaging between users
- [ ] Advanced property filters

## Deployment

### Prepare for Production

1. Update `.env`:
```dotenv
NODE_ENV=production
JWT_SECRET=use-a-strong-random-secret
MONGO_URI=your-production-mongodb-uri
```

2. Build frontend:
```bash
npm run build
```

3. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start server/server.js
```

### Deploy to Heroku

```bash
heroku create prosmart-app
heroku addons:create mongolab:sandbox
git push heroku main
```

## License

MIT License - See LICENSE file for details

## Support

For issues and questions:
1. Check this README first
2. Review error messages in console
3. Check MongoDB connection
4. Verify .env configuration
5. Check browser console for client-side errors

---

**Last Updated:** February 2026
**Version:** 1.0.0


