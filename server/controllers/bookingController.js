const ViewingBooking = require('../models/ViewingBooking');
const Listing = require('../models/Listing');

// @desc    Create a viewing booking
// @route   POST /api/bookings
// @access  Private (Client only)
exports.createBooking = async (req, res) => {
  try {
    const { listingId, viewingDate, viewingTime, message } = req.body;

    // Check if listing exists and is approved
    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    if (listing.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'This listing is not available for viewing'
      });
    }

    // Check for double booking
    const existingBooking = await ViewingBooking.findOne({
      listing: listingId,
      viewingDate: new Date(viewingDate),
      viewingTime,
      status: { $in: ['pending', 'approved'] }
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'This time slot is already booked. Please choose another time.'
      });
    }

    const booking = await ViewingBooking.create({
      listing: listingId,
      client: req.user.id,
      viewingDate,
      viewingTime,
      message,
      status: 'pending'
    });

    // Populate booking with listing and client details
    await booking.populate([
      { path: 'listing', select: 'title location price images' },
      { path: 'client', select: 'name email phone' }
    ]);

    res.status(201).json({
      success: true,
      booking
    });
  } catch (error) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'This time slot is already booked. Please choose another time.'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get my bookings (as client)
// @route   GET /api/bookings/my-bookings
// @access  Private (Client only)
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await ViewingBooking.find({ client: req.user.id })
      .populate('listing', 'title location price images')
      .sort({ viewingDate: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get bookings for my listings (as owner)
// @route   GET /api/bookings/owner-bookings
// @access  Private (Owner only)
exports.getOwnerBookings = async (req, res) => {
  try {
    // Get all listings owned by this user
    const myListings = await Listing.find({ owner: req.user.id }).select('_id');
    const listingIds = myListings.map(l => l._id);

    const bookings = await ViewingBooking.find({ listing: { $in: listingIds } })
      .populate('listing', 'title location price images')
      .populate('client', 'name email phone')
      .sort({ viewingDate: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings/admin/all
// @access  Private (Admin only)
exports.getAllBookingsAdmin = async (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;
    
    let query = {};
    
    if (status) {
      query.status = status;
    }
    
    if (startDate || endDate) {
      query.viewingDate = {};
      if (startDate) query.viewingDate.$gte = new Date(startDate);
      if (endDate) query.viewingDate.$lte = new Date(endDate);
    }

    const bookings = await ViewingBooking.find(query)
      .populate('listing', 'title location price building')
      .populate('client', 'name email phone')
      .populate('owner', 'name email')
      .sort({ viewingDate: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update booking status (Admin)
// @route   PUT /api/bookings/admin/:id/status
// @access  Private (Admin only)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;

    const booking = await ViewingBooking.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes },
      { new: true }
    )
      .populate('listing', 'title location price')
      .populate('client', 'name email phone')
      .populate('owner', 'name email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Cancel booking (Client)
// @route   PUT /api/bookings/:id/cancel
// @access  Private (Client only)
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await ViewingBooking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check ownership
    if (booking.client.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking'
      });
    }

    // Only allow cancellation of pending or approved bookings
    if (!['pending', 'approved'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel this booking'
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get booking statistics (Admin)
// @route   GET /api/bookings/admin/stats
// @access  Private (Admin only)
exports.getBookingStats = async (req, res) => {
  try {
    const total = await ViewingBooking.countDocuments();
    const pending = await ViewingBooking.countDocuments({ status: 'pending' });
    const approved = await ViewingBooking.countDocuments({ status: 'approved' });
    const rejected = await ViewingBooking.countDocuments({ status: 'rejected' });
    const completed = await ViewingBooking.countDocuments({ status: 'completed' });
    const cancelled = await ViewingBooking.countDocuments({ status: 'cancelled' });

    // Get today's bookings
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const todayBookings = await ViewingBooking.countDocuments({
      viewingDate: {
        $gte: today,
        $lt: tomorrow
      }
    });

    res.json({
      success: true,
      stats: {
        total,
        pending,
        approved,
        rejected,
        completed,
        cancelled,
        todayBookings
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Assign salesperson to booking and optionally notify
// @route   PUT /api/bookings/admin/:id/assign
// @access  Private (Admin only)
exports.assignSalesperson = async (req, res) => {
  try {
    const { assignedTo, notify } = req.body;

    const booking = await ViewingBooking.findById(req.params.id)
      .populate('listing', 'title location price')
      .populate('client', 'name email phone');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    booking.assignedTo = assignedTo || null;
    await booking.save();

    // Optionally send notification email to salesperson
    if (notify && assignedTo) {
      try {
        // Resolve salesperson email from Salesperson collection if available
        const Salesperson = require('../models/Salesperson');
        let recipient = null;

        // If assignedTo looks like an id, try find by id
        if (assignedTo && /^[0-9a-fA-F]{24}$/.test(assignedTo)) {
          const sp = await Salesperson.findById(assignedTo);
          if (sp) recipient = sp.email;
        }

        // If still not found, try by name matching
        if (!recipient) {
          const spByName = await Salesperson.findOne({ name: assignedTo });
          if (spByName) recipient = spByName.email;
        }

        // Fallback: if assignedTo contains an @ use it as an email
        if (!recipient && assignedTo.includes('@')) recipient = assignedTo;

        if (recipient) {
          const mailerQueue = require('../utils/mailerQueue');
          const mailOptions = {
            from: process.env.EMAIL_FROM || 'no-reply@prosmart.local',
            to: recipient,
            subject: `New Viewing Assigned: ${booking.listing.title}`,
            text: `You have been assigned to a viewing for ${booking.listing.title} on ${new Date(booking.viewingDate).toLocaleString()} at ${booking.viewingTime}. Client: ${booking.client.name} (${booking.client.email}). Message: ${booking.message || '—'}`
          };

          // enqueue for background sending with retry
          mailerQueue.enqueue(mailOptions, { type: 'assignment', bookingId: booking._id.toString() });
        }
      } catch (mailErr) {
        console.warn('Failed to send assignment email:', mailErr.message || mailErr);
      }
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin analytics - monthly sales and commissions
// @route   GET /api/bookings/admin/analytics
// @access  Private (Admin only)
exports.getAdminAnalytics = async (req, res) => {
  try {
    const now = new Date();
    const past = new Date(now);
    past.setMonth(past.getMonth() - 11);

    const pipeline = [
      { $match: { viewingDate: { $gte: past } } },
      { $lookup: { from: 'listings', localField: 'listing', foreignField: '_id', as: 'listing' } },
      { $unwind: '$listing' },
      { $group: {
          _id: { year: { $year: '$viewingDate' }, month: { $month: '$viewingDate' } },
          bookings: { $sum: 1 },
          sales: { $sum: { $cond: [ { $eq: ['$status', 'completed'] }, '$listing.price', 0 ] } }
      }},
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ];

    const agg = await ViewingBooking.aggregate(pipeline);

    // Build months array for last 12 months
    const months = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      months.push({ label: d.toLocaleString('default', { month: 'short', year: 'numeric' }), year: d.getFullYear(), month: d.getMonth() + 1 });
    }

    const monthMap = {};
    agg.forEach(a => {
      const key = `${a._id.year}-${a._id.month}`;
      monthMap[key] = a;
    });

    const result = months.map(m => {
      const key = `${m.year}-${m.month}`;
      const row = monthMap[key];
      const sales = row ? row.sales : 0;
      const bookings = row ? row.bookings : 0;
      const commission = sales * 0.03; // default 3%
      return { label: m.label, bookings, sales, commission };
    });

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

