const express = require('express');
const router = express.Router();
const {
  createRental,
  getAllRentals,
  getUserRentals,
  getRental,
  updateRental,
  cancelRental
} = require('../controllers/rentalController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.route('/')
  .post(protect, createRental)
  .get(protect, adminOnly, getAllRentals);

router.get('/user/:userId', protect, getUserRentals);

router.route('/:id')
  .get(protect, getRental)
  .put(protect, adminOnly, updateRental)
  .delete(protect, cancelRental);

module.exports = router;
