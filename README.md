# ShowSphere — Event Management & Ticket Booking System (BookMyShow Clone)

A complete **MERN Stack** (MongoDB, Express.js, React.js, Node.js) Full Stack Capstone Project built for Theme 6: **Event Management & Ticket Booking System**.

## Features Implemented

### Core Requirements (Theme 6)
- **Authentication & Role-Based Authorization:** JWT authentication with `user` and `organizer` roles, hashed passwords (`bcryptjs`), protected routes, and persistent login.
- **Event Management (CRUD):** Organizers can create, edit, update, and delete events with venue details, show timings, ticket pricing, categories, and poster banners.
- **Discovery, Search & Category Filtering:** Browse movies, concerts, comedy shows, sports, and theatre events with live keyword search, city filter, and category tabs.
- **Ticket Booking & History:** Interactive seat/ticket booking workflow with booking status (`Confirmed`, `Cancelled`), ticket cancellation with seat restoration, and user booking history.
- **Organizer Dashboard & Attendee Management:** Real-time revenue analytics, total tickets sold, event-wise occupancy tracking, and full attendee list per event.

### Meaningful Extra Features (Beyond Basic Requirements)
1. **Interactive Visual Seat-Map Selection (`A1`–`E8`):** Real-time seat locking/availability matrix where booked seats are disabled and users pick exact seat numbers with dynamic pricing (VIP Front Row vs. Standard Seats).
2. **Digital E-Ticket Pass & Promo Code Engine:** Instant downloadable/printable E-Ticket pass with unique Booking Reference ID, seat badges, and functional promo codes (`FIRST50`, `WEEKEND20`, `STUDENT15`) during checkout.
3. **Verified Attendee Reviews & Star Ratings:** Users who booked an event can rate and review the show, dynamically updating the event's average rating.

---

## Tech Stack
- **Frontend:** React 18, Vite, React Router v6, Tailwind CSS (CDN/Custom styling), Lucide Icons, Axios
- **Backend:** Node.js, Express.js, Mongoose, JSON Web Tokens (JWT), Bcryptjs, Express Validator
- **Database:** MongoDB (MongoDB Atlas)
- **Deployment:** Frontend on **Vercel** | Backend on **Render**

---

## Project Structure
```text
bookmyshow-capstone/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   └── eventController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Booking.js
│   │   ├── Event.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── eventRoutes.js
│   ├── seed/
│   │   └── seedData.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   │   └── axios.js
    │   ├── components/
    │   │   ├── EventCard.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── SeatSelector.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── CreateEditEvent.jsx
    │   │   ├── EventDetails.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── MyBookings.jsx
    │   │   ├── OrganizerDashboard.jsx
    │   │   └── Register.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vercel.json
    └── vite.config.js
```

---

## Local Setup Instructions (VS Code)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Add your MongoDB Atlas URI and JWT_SECRET inside .env
npm run seed   # Populates sample movies, concerts, organizer & user accounts
npm run dev    # Starts backend on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev    # Starts React app on http://localhost:5173
```

---

## Demo Credentials (After Running `npm run seed`)
- **Organizer Account:** `organizer@showsphere.com` / `Password@123`
- **User Account:** `user@showsphere.com` / `Password@123`
- **Promo Codes:** `FIRST50` (₹150 off), `WEEKEND20` (20% off), `STUDENT15` (15% off)

---

## API Endpoints Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new user or organizer |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT |
| `GET` | `/api/auth/me` | Private | Get logged-in user profile |
| `GET` | `/api/events` | Public | Fetch all events (supports `?search=&category=&city=`) |
| `GET` | `/api/events/:id` | Public | Get single event details + booked seats |
| `POST` | `/api/events` | Organizer | Create a new event |
| `PUT` | `/api/events/:id` | Organizer | Update an existing event |
| `DELETE` | `/api/events/:id` | Organizer | Delete an event |
| `POST` | `/api/events/:id/reviews` | User | Add a review & rating to an event |
| `POST` | `/api/bookings` | Private | Book selected seats with optional promo code |
| `GET` | `/api/bookings/my` | Private | Get current user's booking history |
| `PUT` | `/api/bookings/:id/cancel` | Private | Cancel booking & release seats |
| `GET` | `/api/bookings/organizer` | Organizer | View organizer revenue & attendee list |
