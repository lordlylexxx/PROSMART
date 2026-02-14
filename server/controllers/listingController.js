const Listing = require('../models/Listing');

// @desc    Get all listings (approved only for public)
// @route   GET /api/listings
// @access  Public
exports.getListings = async (req, res) => {
  try {
    const { search, type, minPrice, maxPrice, location } = req.query;
    
    let query = { status: 'approved', availability: 'available' };
    
    if (search) {
      query.$text = { $search: search };
    }
    
    if (type) {
      query.type = type;
    }
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const listings = await Listing.find(query)
      .populate('owner', 'name company phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single listing
// @route   GET /api/listings/:id
// @access  Public
exports.getListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('owner', 'name company phone email');

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    res.json({
      success: true,
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all listings by owner
// @route   GET /api/listings/owner/my-listings
// @access  Private (Owner only)
exports.getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({ owner: req.user.id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new listing
// @route   POST /api/listings
// @access  Private (Owner only)
exports.createListing = async (req, res) => {
  try {
    const listing = await Listing.create({
      ...req.body,
      owner: req.user.id,
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update listing
// @route   PUT /api/listings/:id
// @access  Private (Owner only)
exports.updateListing = async (req, res) => {
  try {
    let listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    // Check ownership
    if (listing.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this listing'
      });
    }

    // If rejected, allow edit and resubmit
    if (listing.status === 'rejected') {
      req.body.status = 'pending';
      req.body.rejectionReason = null;
    }

    listing = await Listing.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete listing
// @route   DELETE /api/listings/:id
// @access  Private (Owner only)
exports.deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    // Check ownership
    if (listing.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this listing'
      });
    }

    await listing.deleteOne();

    res.json({
      success: true,
      message: 'Listing removed'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all pending listings (Admin)
// @route   GET /api/listings/admin/pending
// @access  Private (Admin only)
exports.getPendingListings = async (req, res) => {
  try {
    const listings = await Listing.find({ status: 'pending' })
      .populate('owner', 'name email company phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all listings (Admin)
// @route   GET /api/listings/admin/all
// @access  Private (Admin only)
exports.getAllListingsAdmin = async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    
    if (status) {
      query.status = status;
    }

    const listings = await Listing.find(query)
      .populate('owner', 'name email company')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Approve listing
// @route   PUT /api/listings/admin/approve/:id
// @access  Private (Admin only)
exports.approveListing = async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(
      req.params.id,
      { status: 'approved', rejectionReason: null },
      { new: true }
    ).populate('owner', 'name email');

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    res.json({
      success: true,
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Reject listing
// @route   PUT /api/listings/admin/reject/:id
// @access  Private (Admin only)
exports.rejectListing = async (req, res) => {
  try {
    const { reason } = req.body;
    
    const listing = await Listing.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected', rejectionReason: reason },
      { new: true }
    ).populate('owner', 'name email');

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    res.json({
      success: true,
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get listing statistics (Admin)
// @route   GET /api/listings/admin/stats
// @access  Private (Admin only)
exports.getListingStats = async (req, res) => {
  try {
    const total = await Listing.countDocuments();
    const pending = await Listing.countDocuments({ status: 'pending' });
    const approved = await Listing.countDocuments({ status: 'approved' });
    const rejected = await Listing.countDocuments({ status: 'rejected' });
    const available = await Listing.countDocuments({ availability: 'available' });
    const booked = await Listing.countDocuments({ availability: 'booked' });

    res.json({
      success: true,
      stats: {
        total,
        pending,
        approved,
        rejected,
        available,
        booked
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

