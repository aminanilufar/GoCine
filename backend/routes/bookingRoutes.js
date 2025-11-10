import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { bookTicket, getBookedSeats, getMyBookings } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/book",protect,bookTicket);
router.get("/getAllBookings",protect,getMyBookings);
router.get("/booked-seats", protect, getBookedSeats);

export default router; 