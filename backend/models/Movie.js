import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  movie: { type: String, required: true },
  theater: { type: String, required: true },
  time: { type: String, required: true },
  poster: { type: String }, 
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Movie", movieSchema);
