const express = require('express');
const router = express.Router();
const {
  createContact,
  getAllContacts,
  getContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.route('/')
  .post(createContact)
  .get(protect, adminOnly, getAllContacts);

router.route('/:id')
  .get(protect, adminOnly, getContact)
  .put(protect, adminOnly, updateContact)
  .delete(protect, adminOnly, deleteContact);

module.exports = router;
