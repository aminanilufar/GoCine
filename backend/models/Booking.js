import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    movie: String,
    theater: String,
    time: String,
    seats: [String], 
    totalAmount: Number,
    bookedAt: { type: Date, default: Date.now },
    date: { type: String, required: true }
});
export default mongoose.model("Booking", bookingSchema);