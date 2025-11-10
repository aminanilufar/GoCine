import React from "react";
import movieImage from "../assets/hanna.jpg";
import Navbar from "../components/Navbar";
import BookNow from "../components/BookNow";
import Moviebar from "../components/Moviebar";
import Theatre from "../components/Theaters";
import Footer from "../components/Footer";
import About     from "../components/About";
import "../App.css";

export default function Home() {
  return (
    <div className="app">
      <img src={movieImage} alt="movie image" className="background_image" />
      <Navbar />
      <div id="booknow">
        <BookNow />
      </div>
      <div id="moviebar">
        <Moviebar />
      </div>
      <div id="theatre">
        <Theatre />
        </div>
        <div id="about">
        <About/>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}
