import Movie from "../models/Movie.js";

export const uploadMovie = async (req, res) => {
  try {
    const { movie, theater, time } = req.body;

    if (!movie || !theater || !time) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const poster = req.file ? req.file.filename : null;

    const newMovie = await Movie.create({
      movie,
      theater,
      time,
      poster, 
    });

    res.json({
      message: "Movie uploaded successfully",
      movie: newMovie,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// _______getAllUploadMovies________
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json({ movies });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
