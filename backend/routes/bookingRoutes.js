const express = require('express');
const {
  createBooking,
  getMyBookings,
  cancelBooking,
  getOrganizerDashboard,
} = require('../controllers/bookingController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.put('/:id/cancel', protect, cancelBooking);
router.get(
  '/organizer',
  protect,
  authorizeRoles('organizer'),
  getOrganizerDashboard
);

module.exports = router;
