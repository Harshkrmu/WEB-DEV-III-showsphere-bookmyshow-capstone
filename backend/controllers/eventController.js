const { validationResult } = require('express-validator');
const Event = require('../models/Event');

// @desc    Get all events with search, category, and city filters
// @route   GET /api/events
exports.getEvents = async (req, res, next) => {
  try {
    const { search, category, city } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }
    if (city && city !== 'All Cities') {
      query.city = city;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { venue: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const events = await Event.find(query)
      .populate('organizer', 'name email')
      .sort({ date: 1 });

    res.json(events);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
exports.getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id).populate(
      'organizer',
      'name email'
    );
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new event (Organizer only)
// @route   POST /api/events
exports.createEvent = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const {
      title,
      description,
      category,
      city,
      venue,
      date,
      time,
      language,
      duration,
      bannerUrl,
      ticketPrice,
      vipPrice,
    } = req.body;

    const event = await Event.create({
      title,
      description,
      category,
      city,
      venue,
      date,
      time,
      language,
      duration,
      bannerUrl:
        bannerUrl ||
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
      ticketPrice: Number(ticketPrice),
      vipPrice: vipPrice ? Number(vipPrice) : Math.round(Number(ticketPrice) * 1.5),
      totalSeats: 40,
      bookedSeats: [],
      organizer: req.user._id,
    });

    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
};

// @desc    Update an event (Owner Organizer only)
// @route   PUT /api/events/:id
exports.updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this event' });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedEvent);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an event (Owner Organizer only)
// @route   DELETE /api/events/:id
exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }

    await event.deleteOne();
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Add review & rating to an event
// @route   POST /api/events/:id/reviews
exports.addEventReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const alreadyReviewed = event.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'You have already reviewed this show' });
    }

    event.reviews.push({
      user: req.user._id,
      userName: req.user.name,
      rating: Number(rating),
      comment,
    });

    const totalRating = event.reviews.reduce((acc, item) => item.rating + acc, 0);
    event.averageRating = Number((totalRating / event.reviews.length).toFixed(1));

    await event.save();
    res.status(201).json({ message: 'Review added', event });
  } catch (error) {
    next(error);
  }
};
