import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IndianRupee,
  Ticket,
  CalendarDays,
  Edit,
  Trash2,
  Users,
} from 'lucide-react';
import API from '../api/axios';

const OrganizerDashboard = () => {
  const [data, setData] = useState({
    stats: { totalEvents: 0, totalTicketsSold: 0, totalRevenue: 0 },
    events: [],
    bookings: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const res = await API.get('/bookings/organizer');
      setData(res.data);
    } catch (error) {
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleDelete = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await API.delete(`/events/${eventId}`);
      fetchDashboard();
    } catch (error) {
      alert(error.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-400">
        Loading Organizer Analytics...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Organizer Studio & Analytics
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage published shows, track box-office revenue, and view attendees.
          </p>
        </div>
        <Link
          to="/organizer/create"
          className="bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
        >
          + Publish New Event
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Total Revenue</span>
            <IndianRupee className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-white mt-2">
            ₹{data.stats.totalRevenue.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Tickets Sold</span>
            <Ticket className="w-5 h-5 text-rose-500" />
          </div>
          <p className="text-3xl font-extrabold text-white mt-2">
            {data.stats.totalTicketsSold}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Active Shows</span>
            <CalendarDays className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-3xl font-extrabold text-white mt-2">
            {data.stats.totalEvents}
          </p>
        </div>
      </div>

      {/* Published Events Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-bold text-white mb-4">My Listed Shows</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3 pr-4">Show Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Occupancy</th>
                <th className="py-3 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.events.map((ev) => (
                <tr key={ev._id}>
                  <td className="py-3.5 pr-4 font-semibold text-white">
                    {ev.title}
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">{ev.category}</td>
                  <td className="py-3.5 px-4 text-slate-300">
                    {new Date(ev.date).toLocaleDateString('en-IN')} • {ev.time}
                  </td>
                  <td className="py-3.5 px-4 text-amber-400 font-semibold">
                    {ev.bookedSeats?.length || 0} / {ev.totalSeats} seats
                  </td>
                  <td className="py-3.5 pl-4 text-right space-x-2">
                    <Link
                      to={`/organizer/edit/${ev._id}`}
                      className="inline-flex items-center gap-1 text-xs bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(ev._id)}
                      className="inline-flex items-center gap-1 text-xs bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 px-3 py-1.5 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Attendee List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-rose-500" />
          Attendee Bookings
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3 pr-4">Booking ID</th>
                <th className="py-3 px-4">Attendee</th>
                <th className="py-3 px-4">Event</th>
                <th className="py-3 px-4">Seats</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 pl-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.bookings.map((b) => (
                <tr key={b._id}>
                  <td className="py-3 pr-4 font-mono text-xs text-rose-400">
                    {b.bookingCode}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-white">{b.user?.name}</div>
                    <div className="text-xs text-slate-400">{b.user?.email}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-300">{b.event?.title}</td>
                  <td className="py-3 px-4 font-bold text-amber-400">
                    {b.seats.join(', ')}
                  </td>
                  <td className="py-3 px-4 text-white font-semibold">
                    ₹{b.totalAmount}
                  </td>
                  <td className="py-3 pl-4">
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        b.status === 'Confirmed'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-rose-500/15 text-rose-400'
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
