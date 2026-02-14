const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  getAllBookingsAdmin,
  updateBookingStatus,
  cancelBooking,
  getBookingStats
} = require('../controllers/bookingController');
const { protect, authorize, adminOnly, clientOnly, ownerOnly } = require('../middleware/auth');

// Client routes
router.post('/', protect, clientOnly, createBooking);
router.get('/my-bookings', protect, clientOnly, getMyBookings);
router.put('/:id/cancel', protect, clientOnly, cancelBooking);

// Owner routes
router.get('/owner-bookings', protect, ownerOnly, getOwnerBookings);

// Admin routes
router.get('/admin/all', protect, adminOnly, getAllBookingsAdmin);
router.get('/admin/stats', protect, adminOnly, getBookingStats);
router.get('/admin/analytics', protect, adminOnly, require('../controllers/bookingController').getAdminAnalytics);
router.put('/admin/:id/status', protect, adminOnly, updateBookingStatus);
router.put('/admin/:id/assign', protect, adminOnly, require('../controllers/bookingController').assignSalesperson);

module.exports = router;

