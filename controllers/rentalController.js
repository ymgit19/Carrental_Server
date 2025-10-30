const Rental = require('../models/Rental');
const Car = require('../models/Car');

// @desc    Create new rental booking
// @route   POST /api/rentals
// @access  Private
exports.createRental = async (req, res) => {
  try {
    const { carId, startDate, endDate } = req.body;

    // Check if car exists and is available
    const car = await Car.findById(carId);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }

    if (!car.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Car is not available for rental'
      });
    }

    // Calculate total price
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end - start;
    const totalDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    const totalPrice = totalDays * car.pricePerDay;

    const rental = await Rental.create({
      userId: req.user._id,
      carId,
      startDate,
      endDate,
      totalDays,
      totalPrice
    });

    res.status(201).json({
      success: true,
      message: 'Rental booking created successfully',
      data: rental
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all rentals
// @route   GET /api/rentals
// @access  Private/Admin
exports.getAllRentals = async (req, res) => {
  try {
    const { status } = req.query;
    
    let query = {};
    if (status) {
      query.status = status;
    }

    const rentals = await Rental.find(query)
      .populate('userId', 'name email phone')
      .populate('carId', 'name model type pricePerDay')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rentals.length,
      data: rentals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get user rentals
// @route   GET /api/rentals/user/:userId
// @access  Private
exports.getUserRentals = async (req, res) => {
  try {
    const rentals = await Rental.find({ userId: req.params.userId })
      .populate('carId', 'name model type pricePerDay images')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rentals.length,
      data: rentals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single rental
// @route   GET /api/rentals/:id
// @access  Private
exports.getRental = async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id)
      .populate('userId', 'name email phone')
      .populate('carId', 'name model type pricePerDay');

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found'
      });
    }

    res.status(200).json({
      success: true,
      data: rental
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update rental status
// @route   PUT /api/rentals/:id
// @access  Private/Admin
exports.updateRental = async (req, res) => {
  try {
    const rental = await Rental.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found'
      });
    }

    res.status(200).json({
      success: true,
      data: rental
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Cancel rental
// @route   DELETE /api/rentals/:id
// @access  Private
exports.cancelRental = async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id);

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found'
      });
    }

    // Check if user owns this rental or is admin
    if (rental.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this rental'
      });
    }

    rental.status = 'cancelled';
    await rental.save();

    res.status(200).json({
      success: true,
      message: 'Rental cancelled successfully',
      data: rental
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
