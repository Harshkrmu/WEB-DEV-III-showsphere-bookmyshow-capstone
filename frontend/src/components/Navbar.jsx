import { Link, useNavigate } from 'react-router-dom';
import { Ticket, PlusCircle, LayoutDashboard, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ selectedCity, setSelectedCity }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-rose-600 p-2 rounded-lg">
              <Ticket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">
              Show<span className="text-rose-500">Sphere</span>
            </span>
          </Link>

          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="hidden sm:block bg-slate-800 text-slate-200 text-sm px-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-rose-500"
          >
            <option value="All Cities">All Cities</option>
            <option value="Delhi NCR">Delhi NCR</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bengaluru">Bengaluru</option>
          </select>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {user ? (
            <>
              {user.role === 'organizer' ? (
                <>
                  <Link
                    to="/organizer/dashboard"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800"
                  >
                    <LayoutDashboard className="w-4 h-4 text-rose-500" />
                    <span className="hidden md:inline">Dashboard</span>
                  </Link>
                  <Link
                    to="/organizer/create"
                    className="flex items-center gap-1.5 text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 rounded-lg transition"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>List Show</span>
                  </Link>
                </>
              ) : (
                <Link
                  to="/my-bookings"
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800"
                >
                  <Ticket className="w-4 h-4 text-rose-500" />
                  <span>My Tickets</span>
                </Link>
              )}

              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs font-semibold text-white">
                    {user.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-rose-400">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
