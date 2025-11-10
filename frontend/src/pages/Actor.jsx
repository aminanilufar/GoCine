import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Actor() {
  const location = useLocation();
  const actor = location.state;

  return (
    <div>
      <Navbar />

      <div className="actor-details">
        <img src={actor.image} alt={actor.name} className="actor-photo" />

        <div className="actor-info">
          <h1>{actor.name}</h1>
          <h3>{actor.role}</h3>
          <p>{actor.bio}</p>
        </div>
      </div>
    </div>
  );
}
