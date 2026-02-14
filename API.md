# PROSMART API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

Get token from login or register response.

---

## Public Endpoints (No Auth Required)

### List All Approved Properties
```
GET /listings
```

**Query Parameters:**
- `search` - Search by title/location/description
- `type` - Filter by type (Studio, 1BR, 2BR, etc)
- `minPrice` - Minimum price (₱)
- `maxPrice` - Maximum price (₱)
- `location` - Filter by location

**Example:**
```bash
curl "http://localhost:5000/api/listings?location=Makati&minPrice=20000&maxPrice=50000"
```

**Response:**
```json
{
  "success": true,
  "count": 45,
  "listings": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "100 WEST - Unit 2301",
      "location": "Makati",
      "price": 35000,
      "type": "2BR",
      "bedrooms": 2,
      "bathrooms": 1,
      "area": "55",
      "images": ["path/to/image.jpg"],
      "status": "approved",
      "availability": "available"
    }
  ]
}
```

### Get Single Property
```
GET /listings/:id
```

**Example:**
```bash
curl http://localhost:3000/api/listings/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "listing": { /* full listing object */ }
}
```

### Health Check
```
GET /health
```

---

## Authentication Endpoints

### Register New User
```
POST /auth/register
```

**Body:**
```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "password": "password123",
  "phone": "09123456789",
  "role": "client",
  "budget": "₱25,000 - ₱50,000",
  "preferredLocation": "Makati"
}
```

**Roles:** `client`, `owner`, `admin`

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Smith",
    "email": "john@example.com",
    "role": "client"
  }
}
```

### Login
```
POST /auth/login
```

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as register

### Get Current User
```
GET /auth/me
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "user": { /* user object */ }
}
```

### Update Profile
```
PUT /auth/profile
Authorization: Bearer <token>
```

**Body:**
```json
{
  "phone": "09123456789",
  "budget": "₱50,000 - ₱75,000",
  "preferredLocation": "Paranaque"
}
```

---

## Booking Endpoints

### Create Viewing Booking (Client Only)
```
POST /bookings
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "listingId": "507f1f77bcf86cd799439011",
  "viewingDate": "2024-02-25",
  "viewingTime": "10:00 AM",
  "message": "I'm interested in viewing this property"
}
```

**Response:**
```json
{
  "success": true,
  "booking": {
    "_id": "507f1f77bcf86cd799439012",
    "listing": { /* listing info */ },
    "client": { /* client info */ },
    "viewingDate": "2024-02-25T00:00:00Z",
    "viewingTime": "10:00 AM",
    "status": "pending",
    "createdAt": "2024-02-20T10:30:00Z"
  }
}
```

### Get My Bookings (Client Only)
```
GET /bookings/my-bookings
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "bookings": [ /* array of client's bookings */ ]
}
```

### Cancel Booking (Client Only)
```
PUT /bookings/:id/cancel
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "booking": { /* updated booking */ }
}
```

### Get All Bookings (Admin Only)
```
GET /bookings/admin/all
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` - Filter by status (pending, approved, rejected, completed)
- `startDate` - Filter from date (YYYY-MM-DD)
- `endDate` - Filter to date (YYYY-MM-DD)

**Example:**
```bash
curl "http://localhost:5000/api/bookings/admin/all?status=pending&startDate=2024-02-20" \
  -H "Authorization: Bearer <token>"
```

### Update Booking Status (Admin Only)
```
PUT /bookings/admin/:id/status
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "status": "approved",
  "adminNotes": "Approved - property available"
}
```

**Status Values:**
- `pending` - Awaiting admin action
- `approved` - Booking confirmed
- `rejected` - Booking declined
- `completed` - Viewing completed
- `cancelled` - Client cancelled

**Response:**
```json
{
  "success": true,
  "booking": { /* updated booking */ }
}
```

### Get Booking Statistics (Admin Only)
```
GET /bookings/admin/stats
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "stats": {
    "total": 150,
    "pending": 25,
    "approved": 80,
    "rejected": 15,
    "completed": 30,
    "cancelled": 0,
    "todayBookings": 3
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide email and password"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Listing not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## Rate Limits

Currently no rate limiting. In production, implement:
- 100 requests per 15 minutes per IP
- 1000 requests per hour per token

---

## CORS Policy

Frontend URL: `http://localhost:3000`

In production, update CORS in `server.js`:
```javascript
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true
}));
```

---

## Example Usage

### Complete Flow: Search → Book → Check Status

```bash
# 1. Search for properties
curl "http://localhost:5000/api/listings?location=Makati&minPrice=20000&maxPrice=50000"

# 2. Get property details
curl http://localhost:5000/api/listings/507f1f77bcf86cd799439011

# 3. Register/Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"client@example.com","password":"pass123"}'
# Save the token from response

# 4. Create booking
curl -X POST http://localhost:5000/api/bookings \
  -H "Authorization: Bearer TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "listingId":"507f1f77bcf86cd799439011",
    "viewingDate":"2024-02-25",
    "viewingTime":"10:00 AM",
    "message":"Interested"
  }'

# 5. Check my bookings
curl http://localhost:5000/api/bookings/my-bookings \
  -H "Authorization: Bearer TOKEN_HERE"
```

---

## Postman Collection

Import this to Postman for easy testing:

1. Create new collection "PROSMART"
2. Add folders: Public, Auth, Bookings (Admin)
3. Add requests from above examples
4. Set {{base_url}} = http://localhost:5000/api
5. Set {{token}} from auth requests

---

**Last Updated:** February 2026
**API Version:** 1.0
