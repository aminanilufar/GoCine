import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaUserCircle } from "react-icons/fa";
import moviewatch1 from "../../assets/moviewatch1.jpeg";

export default function GetBookings() {
  const [bookings, setBookings] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/bookings/getAllBookings", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setBookings(res.data.bookings || []))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div
          className="upload-page-bg"
          style={{ backgroundImage: `url(${moviewatch1})` }}
        >
    <div className="dashboard-content-area">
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

      <div className="main-content-card">
        <div className="table-header-controls">
          <h2 className="table-title">All Bookings</h2>
        </div>

        <div className="total-counts">
          <p>
            Total Bookings: <strong>{bookings.length}</strong>
          </p>
        </div>

        {bookings.length === 0 && (
          <p className="no-data-message">No bookings found.</p>
        )}

        {bookings.length > 0 && (
          <table className="bookings-table">
            <thead>
              <tr>
                <th>Movie</th>
                <th>User Name</th>
                <th>Theater</th>
                <th>Show Time</th>
                <th>Date</th>
                <th>Seat Numbers</th>
                <th>Amount (₹)</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td><strong>{b.movie}</strong></td>
                  <td>{b.userId?.name || "N/A"}</td>
                  <td>{b.theater}</td>
                  <td>{b.time}</td>
                  <td>{b.date}</td>
                  <td>{b.seats?.length > 0 ? b.seats.join(", ") : "No seats"}</td>
                  <td>{b.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
    </div>
  );
}
