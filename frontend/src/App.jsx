import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import MyBookings from './pages/MyBookings';
import OrganizerDashboard from './pages/OrganizerDashboard';
import CreateEditEvent from './pages/CreateEditEvent';

function App() {
  const [selectedCity, setSelectedCity] = useState('All Cities');

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
          />
          <main className="flex-1">
            <Routes>
              <Route
                path="/"
                element={<Home selectedCity={selectedCity} />}
              />
              <Route path="/events/:id" element={<EventDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/my-bookings"
                element={
                  <ProtectedRoute>
                    <MyBookings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/dashboard"
                element={
                  <ProtectedRoute requiredRole="organizer">
                    <OrganizerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/create"
                element={
                  <ProtectedRoute requiredRole="organizer">
                    <CreateEditEvent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/edit/:id"
                element={
                  <ProtectedRoute requiredRole="organizer">
                    <CreateEditEvent />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
