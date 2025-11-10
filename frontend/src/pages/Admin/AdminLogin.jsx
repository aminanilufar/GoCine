import React, { useState } from "react";
import axios from "axios";
import "../../App.css";
import loginImage from "../../assets/moviewatch.jpeg"; 

export default function AdminLogin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleAdminLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/admin/adminlogin", {
        email,
        password,
      });

      localStorage.setItem("adminToken", res.data.token);
      setMessage("Admin Login Successful!");

      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 800);

    } catch (error) {
      setMessage("Invalid admin credentials");
    }
  };

  return (
    <div className="page-wrapper">

      <div className="reg-container">

        <div className="reg-image-wrapper">
          <img src={loginImage} alt="Admin Login" className="side-image" />
        </div>

    
        <form className="reg-form" onSubmit={handleAdminLogin}>
          <h2 className="gocine-logo">
            Go<span className="highlight">Cine</span>
          </h2>

          <h3 className="reg-title">Admin Login</h3>

          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login as Admin</button>

          {message && <p className="reg-message">{message}</p>}
        </form>

      </div>

    </div>
  );
}
