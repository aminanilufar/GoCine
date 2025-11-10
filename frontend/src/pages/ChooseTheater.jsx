import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../App.css";

export default function ChooseTheater() {
  const [theaters, setTheaters] = useState({});
  const [selectedTheater, setSelectedTheater] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movieTimings, setMovieTimings] = useState({});
  const [movieImages, setMovieImages] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/movies/all")
      .then((res) => {
        const movies = res.data.movies;

        const theaterMap = {};
        const timingMap = {};
        const imageMap = {};

        movies.forEach((m) => {
          if (!theaterMap[m.theater]) theaterMap[m.theater] = [];
          if (!theaterMap[m.theater].includes(m.movie))
            theaterMap[m.theater].push(m.movie);

          if (!timingMap[m.theater]) timingMap[m.theater] = {};
          if (!timingMap[m.theater][m.movie])
            timingMap[m.theater][m.movie] = [];

          timingMap[m.theater][m.movie].push(m.time);

          if (m.poster) {
            imageMap[m.movie] = `http://localhost:5000/uploads/${m.poster}`;
          }
        });

        setTheaters(theaterMap);
        setMovieTimings(timingMap);
        setMovieImages(imageMap);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="choose-theater-page">
      <Navbar />

      <div className="choose-theater-container">
        <h2>Ready, Set, Choose Your Theatre!</h2>

        <div className="theater-list">
          {Object.keys(theaters).length === 0 && <p>No theaters available</p>}

          {Object.keys(theaters).map((theater, index) => (
            <a
              key={index}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setSelectedTheater(theater);
                setSelectedMovie(null);
              }}
            >
              {theater}
            </a>
          ))}
        </div>
      </div>

      {selectedTheater && !selectedMovie && (
        <div className="modal-overlay" onClick={() => setSelectedTheater(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedTheater}</h3>
            <p>Select a movie:</p>

            <div className="showtime-boxes">
              {theaters[selectedTheater].map((movie, index) => (
                <button
                  key={index}
                  className="showtime-btn"
                  onClick={() => setSelectedMovie(movie)}
                >
                  {movie}
                </button>
              ))}
            </div>

            <button
              className="close-btn"
              onClick={() => setSelectedTheater(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {selectedMovie && (
        <div className="modal-overlay" onClick={() => setSelectedMovie(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={movieImages[selectedMovie]}
              alt={selectedMovie}
              className="movie-poster"
              style={{
                width: "100%",
                maxHeight: "300px",
                maxWidth: "200px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />

            <h3>{selectedMovie}</h3>
            <p>Select a showtime:</p>

            <div className="showtime-boxes">
              {(movieTimings[selectedTheater][selectedMovie] || [])
                .sort()
                .map((time, index) => (
                  <button
                    key={index}
                    className="showtime-btn"
                    onClick={() => {
                      window.location.href = `/seatselection?theater=${encodeURIComponent(
                        selectedTheater
                      )}&movie=${encodeURIComponent(
                        selectedMovie
                      )}&time=${encodeURIComponent(time)}`;
                    }}
                  >
                    {time}
                  </button>
                ))}
            </div>

            <button className="close-btn" onClick={() => setSelectedMovie(null)}>
              Back
            </button>
          </div>
        </div>
      )}

      <Footer style={{ padding: "50px 900px" }} />
    </div>
  );
}
