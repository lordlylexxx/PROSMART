const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please provide a unit title'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Please provide a location'],
    trim: true
  },
  area: {
    type: String,
    required: [true, 'Please provide floor area'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: 0
  },
  type: {
    type: String,
    enum: ['Studio', '1BR', '2BR', '3BR', '4BR+', 'Penthouse', 'Bedspace'],
    required: true
  },
  bedrooms: {
    type: Number,
    default: 1
  },
  bathrooms: {
    type: Number,
    default: 1
  },
  description: {
    type: String,
    trim: true
  },
  features: [{
    type: String
  }],
  images: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  availability: {
    type: String,
    enum: ['available', 'booked', 'unavailable'],
    default: 'available'
  },
  rejectionReason: {
    type: String
  },
  // Additional fields for condo listings
  building: {
    type: String,
    trim: true
  },
  floor: {
    type: String,
    trim: true
  },
  unitNumber: {
    type: String,
    trim: true
  },
  furnishing: {
    type: String,
    enum: ['Unfurnished', 'Semi-Furnished', 'Fully Furnished'],
    default: 'Unfurnished'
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

// Update timestamp on save
listingSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

// Index for search
listingSchema.index({ title: 'text', location: 'text', description: 'text' });

module.exports = mongoose.model('Listing', listingSchema);

