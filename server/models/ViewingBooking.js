const mongoose = require('mongoose');

const viewingBookingSchema = new mongoose.Schema({
  listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  viewingDate: {
    type: Date,
    required: [true, 'Please provide a viewing date']
  },
  viewingTime: {
    type: String,
    required: [true, 'Please provide a viewing time']
  },
  message: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'completed', 'cancelled'],
    default: 'pending'
  },
  adminNotes: {
    type: String,
    trim: true
  },
  assignedTo: {
    type: String,
    trim: true,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index to prevent double-booking
viewingBookingSchema.index({ listing: 1, viewingDate: 1, viewingTime: 1 }, { unique: true });

// Update timestamp on save
viewingBookingSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('ViewingBooking', viewingBookingSchema);

