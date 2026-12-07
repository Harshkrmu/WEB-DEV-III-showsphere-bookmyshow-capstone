import { useEffect, useState } from 'react';
import { Ticket, Calendar, MapPin, Printer, XCircle } from 'lucide-react';
import API from '../api/axios';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/bookings/my');
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Cancel this ticket booking and release seats?')) return;
    try {
      await API.put(`/bookings/${bookingId}/cancel`);
      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to cancel booking');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            My E-Tickets & Booking History
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            View digital passes, seat numbers, or manage upcoming bookings.
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl"
        >
          <Printer className="w-4 h-4" />
          Print Pass
        </button>
      </div>

      {loading ? (
        <div className="text-center py-16 text-slate-400">
          Loading your tickets...
        </div>
      ) : bookings.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
          <Ticket className="w-10 h-10 text-rose-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No Tickets Booked Yet</h3>
          <p className="text-sm text-slate-400 mt-1">
            Explore movies and live events to book your first show!
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col md:flex-row"
            >
              <img
                src={b.event?.bannerUrl}
                alt={b.event?.title}
                className="w-full md:w-52 h-44 md:h-auto object-cover"
              />

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono bg-slate-950 border border-slate-700 px-2.5 py-1 rounded text-rose-400">
                      ID: {b.bookingCode}
                    </span>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        b.status === 'Confirmed'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-rose-500/15 text-rose-400'
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mt-2">
                    {b.event?.title}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-rose-500" />
                      <span>
                        {b.event?.date &&
                          new Date(b.event.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}{' '}
                        • {b.event?.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-rose-500" />
                      <span>
                        {b.event?.venue}, {b.event?.city}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-6">
                    <div>
                      <span className="text-[11px] uppercase text-slate-400 block">
                        Seats ({b.ticketCount})
                      </span>
                      <span className="text-sm font-extrabold text-amber-400">
                        {b.seats.join(', ')}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase text-slate-400 block">
                        Paid Amount
                      </span>
                      <span className="text-sm font-extrabold text-white">
                        ₹{b.totalAmount}
                      </span>
                    </div>
                  </div>

                  {b.status === 'Confirmed' && (
                    <button
                      onClick={() => handleCancel(b._id)}
                      className="no-print flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-500/10 px-3 py-2 rounded-lg"
                    >
                      <XCircle className="w-4 h-4" />
                      Cancel Ticket
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
