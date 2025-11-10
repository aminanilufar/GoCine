import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import gocine from "../assets/moviewatch.jpeg";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/users/register", {
        name,
        email,
        password,
      });

      setMessage("Registration successful! Please login.");
    } catch (error) {
      setMessage("Registration failed. Try again.");
    }
  };

  return (
    <div className="page-wrapper">

  <div className="reg-container" style={{marginTop:"50px"}}>

    <div className="reg-image-wrapper">
      <img src={gocine} alt="GoCine Register" className="side-image" />
    </div>


    <form className="reg-form" onSubmit={handleRegister}>
      <h2 className="gocine-logo">
        Go<span className="highlight">Cine</span>
      </h2>

      <h3 className="reg-title">Create Your Account</h3>

      <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

      <button type="submit">Register</button>
      {message && <p className="reg-message">{message}</p>}
    </form>

  </div>

  {/* ✅ LINKS BELOW THE CONTAINER */}
  <div className="reg-links-below">
    <p>
      Already have an account?
      <Link to="/login" className="reg-link"> <strong>Login</strong></Link>
    </p>

    <p>
      Are you admin?
      <Link to="/adminlogin" className="reg-link"> <strong>Login here</strong></Link>
    </p>
  </div>

</div>

  );
}
