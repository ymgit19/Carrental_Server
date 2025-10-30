const express = require('express');
const router = express.Router();
const {
  getAllCars,
  getCar,
  createCar,
  updateCar,
  deleteCar
} = require('../controllers/carController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.route('/')
  .get(getAllCars)
  .post(protect, adminOnly, createCar);

router.route('/:id')
  .get(getCar)
  .put(protect, adminOnly, updateCar)
  .delete(protect, adminOnly, deleteCar);

module.exports = router;
