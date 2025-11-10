import jwt from "jsonwebtoken";
import Booking from "../models/Booking.js";

// ____ticketBooking____
export const bookTicket = async (req, res) => {
  const { movie, theater, time, seats, totalAmount } = req.body;

  if (!movie || !theater || !time || !seats || !totalAmount) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const today = new Date().toISOString().split("T")[0];

  const booking = await Booking.create({
    userId: req.user.id,
    movie,
    theater,
    time,
    seats,
    totalAmount,
    date: today
  });

  res.json({ message: "Booking Successful" });
};


// ____getAllBookings_____
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("userId", "name email")  
      .sort({ bookedAt: -1 });

    if (!bookings.length) {
      return res.json({ message: "No bookings found", bookings: [] });
    }

    res.json({ bookings });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};



// _____ToGetBookedSeats_____
export const getBookedSeats = async (req, res) => {
  const { movie, theater, time } = req.query;

  const today = new Date().toISOString().split("T")[0];

  const bookings = await Booking.find({
    movie,
    theater,
    time,
    date: today
  });


  const bookedSeats = bookings.flatMap((b) =>
    b.seats.map((s) => String(s))
  );

  res.json({ bookedSeats });
};
