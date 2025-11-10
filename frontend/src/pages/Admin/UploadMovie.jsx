import React, { useState } from "react";
import axios from "axios";
import "../../App.css";
import moviewatch1 from "../../assets/moviewatch1.jpeg";
import { FaUserCircle } from "react-icons/fa";

export default function UploadMovie() {
  const [movie, setMovie] = useState("");
  const [theater, setTheater] = useState("");
  const [time, setTime] = useState("");
  const [poster, setPoster] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const theaters = [
    "Cinepolis: Gokulam Galleria Mall",
    "Palaxi Cinemas HiLITE Mall, Kozhikode",
    "Miraj Cinemas: Blue Diamond Mall, Calicut",
    "ARC Coronation 4k Dolby Atmos",
    "EMax Cinemas Dolby Atmos RGB Laser: Calicut",
    "Surabhi Cinemas 4k Dolby Atmos: Kozhikode",
    "Aashirvad Cineplexx: Kozhikode",
    "The Crown Theatre: Calicut"
  ];

  const showTimes = [
    "10:00 AM",
    "11:00 AM",
    "12:30 PM",
    "1:15 PM",
    "3:00 PM",
    "4:30 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM"
  ];

  const handleImage = (e) => {
    const file = e.target.files[0];
    setPoster(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("movie", movie);
      formData.append("theater", theater);
      formData.append("time", time);
      formData.append("poster", poster);

      await axios.post(
        "http://localhost:5000/api/movies/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setMessage("Movie uploaded successfully!");
      setMovie("");
      setTheater("");
      setTime("");
      setPoster(null);
      setPreview(null);
    } catch (err) {
      console.error(err);
      setMessage("Upload failed");
    }
  };

  return (
    <div
      className="upload-page-bg"
      style={{ backgroundImage: `url(${moviewatch1})` }}
    >
      <nav className="navbar">
        <h2 className="logo">
          Go<span className="highlight">Cine</span>
        </h2>

        <div
          className="dropdown"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <a
            href="#"
            className="user-link"
            onClick={(e) => {
              e.preventDefault();
              setOpen(!open);
            }}
          >
            <FaUserCircle size={28} style={{ color: "white" }} />
          </a>

          {open && (
            <div className="dropdown-menu">
              <a href="/login">Sign Out</a>
            </div>
          )}
        </div>
      </nav>

      <div className="upload-container">
        <h1 className="upload-title">Upload the Latest Shows</h1>

        <form className="upload-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Movie Name"
            value={movie}
            onChange={(e) => setMovie(e.target.value)}
            required
          />

          <select
            value={theater}
            onChange={(e) => setTheater(e.target.value)}
            required
            className="dropdown"
          >
            <option value="">Select Theater</option>
            {theaters.map((t, index) => (
              <option key={index} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            className="dropdown"
          >
            <option value="">Select Show Time</option>
            {showTimes.map((tm, index) => (
              <option key={index} value={tm}>
                {tm}
              </option>
            ))}
          </select>

          <div className="image-upload-box">
            <label className="upload-label">Upload Poster</label>
            <input type="file" accept="image/*" onChange={handleImage} required />
          </div>

          {preview && (
            <img src={preview} alt="preview" className="preview-image" />
          )}

          <button type="submit" className="upload-btn">
            Upload Movie
          </button>
        </form>

        {message && <p className="upload-message">{message}</p>}
      </div>
    </div>
  );
}
