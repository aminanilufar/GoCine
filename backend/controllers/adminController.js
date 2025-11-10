import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Booking from "../models/Booking.js";

// ____Admin______

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123"

export const adminLogin = (req,res) => {
    const {email, password} = req.body;

    if(email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD){
        return res.status(400).json({message: "Invalid admin credentials"});
    }

    const token = jwt.sign(
        {email: ADMIN_EMAIL, role: "admin"},
        process.env.JWT_SECRET,
        {expiresIn:"2d"}
    );

    res.json({message: "Admin login successful",token});
};

// _____getAllBookings_______
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("userId", "name email");
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching bookings" });
  }
};

// _______getAllUsers__________
export const getUsers = async(req,res) => {
    const users = await User.find();
    res.json(users);
};