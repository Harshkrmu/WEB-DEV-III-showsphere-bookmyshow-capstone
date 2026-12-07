import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Star,
  Tag,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import SeatSelector from '../components/SeatSelector';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [promoCode, setPromoCode] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const fetchEvent = async () => {
    try {
      const { data } = await API.get(`/events/${id}`);
      setEvent(data);
    } catch (err) {
      setError('Failed to load event details');
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  if (!event) {
    return (
      <div className="text-center py-20 text-slate-400">
        {error || 'Loading show details...'}
      </div>
    );
  }

  const subtotal = selectedSeats.reduce((sum, seat) => {
    return sum + (seat.startsWith('A') ? event.vipPrice : event.ticketPrice);
  }, 0);

  const handleBooking = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (selectedSeats.length === 0) {
      setError('Please select at least one seat from the seat map.');
      return;
    }

    try {
      setBookingLoading(true);
      setError('');
      await API.post('/bookings', {
        eventId: event._id,
        seats: selectedSeats,
        promoCode,
      });
      navigate('/my-bookings');
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    try {
      await API.post(`/events/${id}/reviews`, { rating, comment });
      setComment('');
      fetchEvent();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not add review');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden mb-8">
        <div className="lg:col-span-1 h-72 lg:h-auto">
          <img
            src={event.bannerUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-2 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full bg-rose-500/15 text-rose-400 text-xs font-bold">
                {event.category}
              </span>
              <span className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                {event.averageRating} ({event.reviews?.length || 0} reviews)
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              {event.title}
            </h1>
            <p className="text-slate-300 mt-3 text-sm leading-relaxed">
              {event.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-sm text-slate-200">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-rose-500" />
                <span>
                  {new Date(event.date).toLocaleDateString('en-IN', {
                    weekday: 'short',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-rose-500" />
                <span>
                  {event.time} ({event.duration})
                </span>
              </div>
              <div className="flex items-center gap-2.5 sm:col-span-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>
                  {event.venue}, {event.city}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400">
            Organized by{' '}
            <span className="text-white font-semibold">
              {event.organizer?.name || 'Official Partner'}
            </span>
          </div>
        </div>
      </div>

      {/* Seat Selection & Checkout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-white mb-4">
            1. Choose Your Seats
          </h2>
          <SeatSelector
            bookedSeats={event.bookedSeats}
            selectedSeats={selectedSeats}
            setSelectedSeats={setSelectedSeats}
            ticketPrice={event.ticketPrice}
            vipPrice={event.vipPrice}
          />

          {/* Verified Reviews Section */}
          <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-rose-500" />
              Audience Ratings & Reviews
            </h3>

            {user && (
              <form
                onSubmit={handleReviewSubmit}
                className="mb-6 bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <label className="text-xs text-slate-400">Your Rating:</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white"
                  >
                    <option value="5">5 ★ - Masterpiece</option>
                    <option value="4">4 ★ - Great Show</option>
                    <option value="3">3 ★ - Good</option>
                    <option value="2">2 ★ - Average</option>
                    <option value="1">1 ★ - Disappointing</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Share your experience about the show or venue..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
                  />
                  <button
                    type="submit"
                    className="bg-rose-600 hover:bg-rose-700 px-4 py-2 rounded-lg text-xs font-semibold text-white"
                  >
                    Post
                  </button>
                </div>
              </form>
            )}

            {event.reviews?.length === 0 ? (
              <p className="text-sm text-slate-400">
                No reviews yet. Be the first to review!
              </p>
            ) : (
              <div className="space-y-3">
                {event.reviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">
                        {rev.userName}
                      </span>
                      <span className="text-xs font-bold text-amber-400">
                        {rev.rating} ★
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Box */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sticky top-24">
            <h2 className="text-xl font-bold text-white mb-4">
              2. Booking Summary
            </h2>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300">
                {error}
              </div>
            )}

            <div className="space-y-3 text-sm border-b border-slate-800 pb-4">
              <div className="flex justify-between text-slate-300">
                <span>Selected Seats ({selectedSeats.length})</span>
                <span className="font-bold text-white">
                  {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Ticket Subtotal</span>
                <span className="font-semibold text-white">₹{subtotal}</span>
              </div>
            </div>

            {/* Promo Code Box */}
            <div className="my-4">
              <label className="text-xs text-slate-400 flex items-center gap-1.5 mb-1.5">
                <Tag className="w-3.5 h-3.5 text-rose-500" />
                Apply Promo Code (Try: FIRST50, WEEKEND20)
              </label>
              <input
                type="text"
                placeholder="Enter promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm uppercase text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <button
              onClick={handleBooking}
              disabled={bookingLoading || selectedSeats.length === 0}
              className="w-full mt-2 bg-rose-600 hover:bg-rose-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <CheckCircle2 className="w-5 h-5" />
              {bookingLoading
                ? 'Confirming Seats...'
                : `Confirm & Pay ₹${subtotal}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
