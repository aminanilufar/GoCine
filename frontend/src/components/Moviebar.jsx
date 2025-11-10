import React from "react";
import birdbox from "../assets/birdbox.jpg";
import eli from "../assets/eli.jpg";
import guilty from "../assets/guilty.jpg";
import lokah from "../assets/lokah1.jpeg";
import romancham from "../assets/romancham.png";
import extraction from "../assets/extraction.jpg";
import silence from "../assets/silence.jpg";
import { FaStar } from "react-icons/fa";
import "../App.css";

export default function Moviebar() {
  return (
    <div className="moviebar">
      <a
        href="https://www.imdb.com/title/tt2737304/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p>2018 • 2h 4m</p>
        <img src={birdbox} alt="Bird Box" />
        <h4>Bird Box</h4>
        <p><FaStar color="gold" /> 9.8/10</p>
      </a>
      <a
        href="https://www.imdb.com/title/tt2737304/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p>2019 • 1h 38m</p>
        <img src={eli} alt="Eli" />
        <h4>Eli</h4>
        <p><FaStar color="gold" /> 5.8/10</p>
      </a>
      <a
        href="https://www.imdb.com/title/tt2737304/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p>2020 • 1h 59m</p>
        <img src={guilty} alt="Guilty" />
        <h4>Guilty</h4>
        <p><FaStar color="gold" /> 5.4/10</p>
      </a>
      <a
        href="https://www.imdb.com/title/tt2737304/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p>2025 • 2h 31m</p>
        <img src={lokah} alt="Lokah" style={{height:"299px"}}/>
        <h4>Lokah</h4>
        <p><FaStar color="gold" /> 8.1/10</p>
      </a>
      <a
        href="https://www.imdb.com/title/tt2737304/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p>2023 • 2h 10m</p>
        <img src={romancham} alt="Romancham" style={{height:"299px"}}/>
        <h4>Romancham</h4>
        <p><FaStar color="gold" /> 7.5/10</p>
      </a>
      <a
        href="https://www.imdb.com/title/tt2737304/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p>2020 • 1h 56m</p>
        <img src={extraction} alt="Extraction" />
        <h4>Extraction</h4>
        <p><FaStar color="gold" /> 6.8/10</p>
      </a>
      <a
        href="https://www.imdb.com/title/tt2737304/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p>2019 • 1h 30m</p>
        <img src={silence} alt="Silence" />
        <h4>Silence</h4>
        <p><FaStar color="gold" /> 5.3/10</p>
      </a>
    </div>
  );
}
