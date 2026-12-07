const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
    },
    category: {
      type: String,
      enum: ['Movies', 'Concerts', 'Comedy', 'Sports', 'Theatre'],
      required: [true, 'Category is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      default: 'Delhi NCR',
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
    },
    date: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    time: {
      type: String,
      required: [true, 'Show time is required'],
    },
    language: {
      type: String,
      default: 'Hindi / English',
    },
    duration: {
      type: String,
      default: '2h 30m',
    },
    bannerUrl: {
      type: String,
      default:
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    },
    ticketPrice: {
      type: Number,
      required: [true, 'Standard ticket price is required'],
      min: 0,
    },
    vipPrice: {
      type: Number,
      default: function () {
        return Math.round(this.ticketPrice * 1.5);
      },
    },
    totalSeats: {
      type: Number,
      default: 40,
    },
    bookedSeats: {
      type: [String],
      default: [],
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    reviews: [reviewSchema],
    averageRating: {
      type: Number,
      default: 4.5,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
