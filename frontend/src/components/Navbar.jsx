import React, { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import axios from "axios";
import "../App.css";
import { useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);


  return (
    <nav className="navbar">
      <h2 className="logo">
        Go<span className="highlight">Cine</span>
      </h2>

      <div className="links">
        <a href="/home">Home</a>
        <a href="#moviebar">Movies</a>
        <a href="#about">About</a>
        <a href="/choosetheatre" 
        style={{border: "1px solid white", borderRadius: "5px", 
                paddingLeft: "10px", paddingRight:"10px", paddingTop:"5px", paddingBottom:"5px"}}>
          Get Tickets
        </a>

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
            <FaUserCircle size={28} />
          </a>

          {open && (
            <div className="dropdown-menu">
              <p>{user?.name || "Guest"}</p>
              <a href="/login">Sign Out</a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
