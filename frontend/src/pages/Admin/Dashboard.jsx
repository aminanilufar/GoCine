import React from "react";
import "../../App.css";
import { FaUserCircle } from "react-icons/fa";
import { useState } from "react";
import moviewatch1 from "../../assets/moviewatch1.jpeg";
import movie3 from "../../assets/movie3.jpeg";


export default function AdminDashboard() {
  const [open, setOpen] = useState(false);
  return (
    <div className="admin-dashboard">
      <nav className="navbar" style={{background: "black", height:"100px"}}>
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
                  <FaUserCircle size={28} style={{color:"white"}}/>
                </a>
      
                {open && (
                  <div className="dropdown-menu">
                    <a href="/login">Sign Out</a>
                  </div>
                )}
              </div>
      </nav>
      <h1>Admin Dashboard</h1>

      <div className="admin-cards">
  <a href="/upload" className="admin-card">
    <div className="left">
      <h2>UPLOAD MOVIES</h2>
      <p>Add movies, showtimes, posters, and manage listings.</p>
    </div>
    <img src={moviewatch1} alt="upload" className="card-img"/>
  </a>

  <a href="/getBookings" className="admin-card">
    <div className="left">
      <h2>VIEW ALL BOOKINGS</h2>
      <p>See every booking made by users in the system.</p>
    </div>
    <img src={movie3} alt="bookings" className="card-img"/>
  </a>
</div>

    </div>
  );
}
