const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a car name'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'Please provide a model'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Please provide a year'],
    min: 1900,
    max: new Date().getFullYear() + 1
  },
  type: {
    type: String,
    required: [true, 'Please provide a car type'],
    enum: ['Sedan', 'SUV', 'Luxury', 'Economy', 'Compact', 'Sports', 'Van']
  },
  seats: {
    type: Number,
    required: [true, 'Please provide number of seats'],
    min: 2,
    max: 15
  },
  transmission: {
    type: String,
    required: [true, 'Please provide transmission type'],
    enum: ['Automatic', 'Manual']
  },
  fuelType: {
    type: String,
    required: [true, 'Please provide fuel type'],
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid']
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Please provide price per day'],
    min: 0
  },
  images: [{
    type: String
  }],
  features: [{
    type: String
  }],
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Car', carSchema);
