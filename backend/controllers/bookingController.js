const Booking = require('../models/Booking');
const Event = require('../models/Event');

const PROMO_CODES = {
  FIRST50: { type: 'flat', value: 150 },
  WEEKEND20: { type: 'percent', value: 20 },
  STUDENT15: { type: 'percent', value: 15 },
};

// @desc    Book seats for an event
// @route   POST /api/bookings
exports.createBooking = async (req, res, next) => {
  try {
    const { eventId, seats, promoCode } = req.body;

    if (!seats || !Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({ message: 'Please select at least one seat' });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check seat availability
    const conflictSeats = seats.filter((s) => event.bookedSeats.includes(s));
    if (conflictSeats.length > 0) {
      return res.status(400).json({
        message: `Seats already booked: ${conflictSeats.join(', ')}`,
      });
    }

    // Row A seats are VIP priced; Rows B-E are standard priced
    const subtotal = seats.reduce((sum, seat) => {
      const isVip = seat.startsWith('A');
      return sum + (isVip ? event.vipPrice : event.ticketPrice);
    }, 0);

    let discountAmount = 0;
    let appliedCode = '';
    if (promoCode) {
      const upperCode = promoCode.trim().toUpperCase();
      const promo = PROMO_CODES[upperCode];
      if (promo) {
        appliedCode = upperCode;
        discountAmount =
          promo.type === 'flat'
            ? Math.min(promo.value, subtotal)
            : Math.round((subtotal * promo.value) / 100);
      }
    }

    const totalAmount = Math.max(0, subtotal - discountAmount);
    const bookingCode = `BMS-${Date.now().toString().slice(-6)}-${Math.floor(
      100 + Math.random() * 900
    )}`;

    const booking = await Booking.create({
      bookingCode,
      user: req.user._id,
      event: event._id,
      seats,
      ticketCount: seats.length,
      subtotal,
      discountAmount,
      promoCodeApplied: appliedCode,
      totalAmount,
      status: 'Confirmed',
    });

    // Lock booked seats in Event
    event.bookedSeats.push(...seats);
    await event.save();

    const populatedBooking = await Booking.findById(booking._id).populate(
      'event',
      'title category venue city date time bannerUrl'
    );

    res.status(201).json(populatedBooking);
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged-in user's bookings
// @route   GET /api/bookings/my
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('event', 'title category venue city date time bannerUrl')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel a booking and release seats
// @route   PUT /api/bookings/:id/cancel
exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    booking.status = 'Cancelled';
    await booking.save();

    // Release seats back to the event
    const event = await Event.findById(booking.event);
    if (event) {
      event.bookedSeats = event.bookedSeats.filter(
        (seat) => !booking.seats.includes(seat)
      );
      await event.save();
    }

    res.json({ message: 'Booking cancelled & seats released', booking });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Organizer dashboard stats & attendee bookings
// @route   GET /api/bookings/organizer
exports.getOrganizerDashboard = async (req, res, next) => {
  try {
    const myEvents = await Event.find({ organizer: req.user._id }).sort({
      createdAt: -1,
    });
    const eventIds = myEvents.map((e) => e._id);

    const bookings = await Booking.find({ event: { $in: eventIds } })
      .populate('user', 'name email city')
      .populate('event', 'title date time venue category')
      .sort({ createdAt: -1 });

    const confirmedBookings = bookings.filter((b) => b.status === 'Confirmed');
    const totalRevenue = confirmedBookings.reduce(
      (sum, b) => sum + b.totalAmount,
      0
    );
    const totalTicketsSold = confirmedBookings.reduce(
      (sum, b) => sum + b.ticketCount,
      0
    );

    res.json({
      stats: {
        totalEvents: myEvents.length,
        totalTicketsSold,
        totalRevenue,
      },
      events: myEvents,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};
