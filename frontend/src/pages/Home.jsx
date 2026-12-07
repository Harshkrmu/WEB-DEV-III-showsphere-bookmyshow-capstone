import { useEffect, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import API from '../api/axios';
import EventCard from '../components/EventCard';

const CATEGORIES = ['All', 'Movies', 'Concerts', 'Comedy', 'Sports', 'Theatre'];

const Home = ({ selectedCity }) => {
  const [events, setEvents] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/events', {
        params: {
          category,
          city: selectedCity,
          search,
        },
      });
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [category, selectedCity]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-rose-950 via-slate-900 to-slate-900 border border-slate-800 p-8 sm:p-12 mb-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Live Entertainment & Cinema Pass
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Book Blockbuster Movies & Live Shows in Seconds.
          </h1>
          <p className="text-slate-300 mt-3 text-sm sm:text-base">
            Pick your exact seats, apply instant student & weekend promo codes,
            and get digital E-Tickets right away.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className="mt-6 flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search movies, concerts, standup, venues..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-950/90 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-rose-500"
              />
            </div>
            <button
              type="submit"
              className="bg-rose-600 hover:bg-rose-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition"
            >
              Search Shows
            </button>
          </form>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${
              category === cat
                ? 'bg-rose-600 text-white'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="text-center py-20 text-slate-400">
          Loading live shows & movies...
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800">
          <p className="text-lg font-semibold text-white">No events found</p>
          <p className="text-sm text-slate-400 mt-1">
            Try changing your city filter or search keyword.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
