import { Link } from 'react-router-dom';
import { Calendar, MapPin, Star } from 'lucide-react';

const EventCard = ({ event }) => {
  const availableSeats = event.totalSeats - (event.bookedSeats?.length || 0);

  return (
    <Link
      to={`/events/${event._id}`}
      className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-rose-500/60 transition duration-300 flex flex-col"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={event.bannerUrl}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur px-2.5 py-1 rounded-md text-xs font-semibold text-rose-400 border border-slate-800">
          {event.category}
        </div>
        <div className="absolute bottom-3 right-3 bg-slate-950/90 px-2.5 py-1 rounded-md text-xs font-bold text-amber-400 flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-amber-400" />
          {event.averageRating || '4.5'}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-rose-400 transition line-clamp-1">
            {event.title}
          </h3>
          <p className="text-xs text-slate-400 mt-1">{event.language}</p>

          <div className="mt-4 space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-rose-500 shrink-0" />
              <span>
                {new Date(event.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}{' '}
                • {event.time}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
              <span className="line-clamp-1">
                {event.venue}, {event.city}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block">Starts at</span>
            <span className="text-base font-extrabold text-white">
              ₹{event.ticketPrice}
            </span>
          </div>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              availableSeats > 10
                ? 'bg-emerald-500/10 text-emerald-400'
                : 'bg-amber-500/10 text-amber-400'
            }`}
          >
            {availableSeats} seats left
          </span>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
