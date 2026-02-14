const express = require('express');
const router = express.Router();
const {
  getListings,
  getListing,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
  getPendingListings,
  getAllListingsAdmin,
  approveListing,
  rejectListing,
  getListingStats
} = require('../controllers/listingController');
const { protect, authorize, adminOnly } = require('../middleware/auth');

// Public routes
router.get('/', getListings);
router.get('/:id', getListing);

// Protected routes - Owner
router.get('/owner/my-listings', protect, authorize('owner'), getMyListings);
router.post('/', protect, authorize('owner'), createListing);
router.put('/:id', protect, authorize('owner'), updateListing);
router.delete('/:id', protect, authorize('owner'), deleteListing);

// Admin routes
router.get('/admin/pending', protect, adminOnly, getPendingListings);
router.get('/admin/all', protect, adminOnly, getAllListingsAdmin);
router.get('/admin/stats', protect, adminOnly, getListingStats);
router.put('/admin/approve/:id', protect, adminOnly, approveListing);
router.put('/admin/reject/:id', protect, adminOnly, rejectListing);

module.exports = router;

