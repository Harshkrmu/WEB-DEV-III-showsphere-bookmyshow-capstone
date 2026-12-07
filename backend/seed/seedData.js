const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');
const Event = require('../models/Event');
const Booking = require('../models/Booking');

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    await Booking.deleteMany();
    await Event.deleteMany();
    await User.deleteMany();

    const organizer = await User.create({
      name: 'PVR & Live Nation Events',
      email: 'organizer@showsphere.com',
      password: 'Password@123',
      role: 'organizer',
      city: 'Delhi NCR',
    });

    const user = await User.create({
      name: 'Aarav Sharma',
      email: 'user@showsphere.com',
      password: 'Password@123',
      role: 'user',
      city: 'Delhi NCR',
    });

    const sampleEvents = [
      {
        title: 'Interstellar: IMAX 70mm Special Re-Release',
        description:
          'Experience Christopher Nolan’s sci-fi masterpiece in breathtaking IMAX laser projection and surround sound. Limited weekend screenings.',
        category: 'Movies',
        city: 'Delhi NCR',
        venue: 'PVR Director’s Cut, Ambience Mall, Gurugram',
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        time: '07:30 PM',
        language: 'English (IMAX 2D)',
        duration: '2h 49m',
        bannerUrl:
          'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
        ticketPrice: 450,
        vipPrice: 750,
        bookedSeats: ['A3', 'A4', 'C4', 'C5'],
        organizer: organizer._id,
        averageRating: 4.9,
      },
      {
        title: 'Arijit Singh — Soulful Symphony Live Tour',
        description:
          'An unforgettable evening of live orchestral Bollywood hits, Sufi melodies, and acoustic magic under the stars.',
        category: 'Concerts',
        city: 'Mumbai',
        venue: 'DY Patil Stadium, Navi Mumbai',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        time: '06:30 PM',
        language: 'Hindi',
        duration: '3h 30m',
        bannerUrl:
          'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1200&q=80',
        ticketPrice: 1499,
        vipPrice: 2999,
        bookedSeats: ['A1', 'A2', 'B5', 'B6'],
        organizer: organizer._id,
        averageRating: 4.8,
      },
      {
        title: 'Zakir Khan — Tathastu Standup Comedy Special',
        description:
          'Sakht Launda returns with brand-new stories on family, friendship, and life’s funniest turning points.',
        category: 'Comedy',
        city: 'Delhi NCR',
        venue: 'Siri Fort Auditorium, New Delhi',
        date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        time: '08:00 PM',
        language: 'Hindi',
        duration: '2h 00m',
        bannerUrl:
          'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1200&q=80',
        ticketPrice: 799,
        vipPrice: 1299,
        bookedSeats: ['B3', 'B4'],
        organizer: organizer._id,
        averageRating: 4.7,
      },
      {
        title: 'India vs Australia — T20 Night Clash',
        description:
          'High-voltage floodlight T20 international showdown featuring world-class batting fireworks and electric stadium atmosphere.',
        category: 'Sports',
        city: 'Bengaluru',
        venue: 'M. Chinnaswamy Stadium, Bengaluru',
        date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        time: '07:00 PM',
        language: 'Live Stadium Event',
        duration: '4h 00m',
        bannerUrl:
          'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
        ticketPrice: 1200,
        vipPrice: 2500,
        bookedSeats: ['A5', 'A6', 'D1', 'D2'],
        organizer: organizer._id,
        averageRating: 4.9,
      },
      {
        title: 'Mughal-e-Azam: The Grand Broadway Musical',
        description:
          'A breathtaking theatrical spectacle featuring live classical singing, Kathak choreography, and royal costumes.',
        category: 'Theatre',
        city: 'Mumbai',
        venue: 'Nita Mukesh Ambani Cultural Centre (NMACC)',
        date: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000),
        time: '07:30 PM',
        language: 'Hindi / Urdu',
        duration: '2h 45m',
        bannerUrl:
          'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80',
        ticketPrice: 999,
        vipPrice: 1899,
        bookedSeats: ['C2', 'C3'],
        organizer: organizer._id,
        averageRating: 4.8,
      },
      {
        title: 'Dune: Part Two — Dolby Atmos Screening',
        description:
          'Paul Atreides unites with the Fremen on Arrakis in this visually stunning sci-fi epic.',
        category: 'Movies',
        city: 'Bengaluru',
        venue: 'INOX Insignia, Nexus Koramangala',
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        time: '09:15 PM',
        language: 'English',
        duration: '2h 46m',
        bannerUrl:
          'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80',
        ticketPrice: 380,
        vipPrice: 650,
        bookedSeats: ['D4', 'D5'],
        organizer: organizer._id,
        averageRating: 4.7,
      },
    ];

    const createdEvents = await Event.insertMany(sampleEvents);

    await Booking.create({
      bookingCode: 'BMS-894312-101',
      user: user._id,
      event: createdEvents[0]._id,
      seats: ['C4', 'C5'],
      ticketCount: 2,
      subtotal: 900,
      discountAmount: 150,
      promoCodeApplied: 'FIRST50',
      totalAmount: 750,
      status: 'Confirmed',
    });

    console.log('Seed Data Inserted Successfully!');
    console.log('Organizer Login -> organizer@showsphere.com / Password@123');
    console.log('User Login      -> user@showsphere.com / Password@123');
    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
