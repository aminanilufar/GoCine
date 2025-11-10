import React, { useState } from "react";
import axios from "axios";
import "../App.css";
import gocine from "../assets/moviewatch.jpeg"; 


export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      setMessage("Login Successful!");

      setTimeout(() => {
        window.location.href = "/home";
      }, 800);

    } catch (error) {
      setMessage("Invalid credentials");
    }
  };

  return (
    <div className="page-wrapper">

      <div className="reg-container">

       
        <div className="reg-image-wrapper">
          <img src={gocine} alt="GoCine" className="side-image" />
        </div>

       
        <form className="reg-form" onSubmit={handleLogin}>
          <h2 className="gocine-logo">
            Go<span className="highlight">Cine</span>
          </h2>

          <h3 className="reg-title">Login to Your Account</h3>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          {message && <p className="reg-message">{message}</p>}

          <p className="reg-switch">
            Don’t have an account?
            <span className="reg-link" onClick={() => (window.location.href = "/")}>
              {" "}Register here
            </span>
          </p>
        </form>
      </div>

    </div>
  );
}
