import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Confetti from "react-confetti";
import "../App.css";

import eli from "../assets/eli.jpg";
import guilty from "../assets/guilty.jpg";
import lokah from "../assets/lokah1.jpeg";
import romancham from "../assets/romancham.png";
import silence from "../assets/silence.jpg";



export default function Payment() {
  const location = useLocation();
  const { movie, theater, time, seats } = location.state || {};
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const movieImages = {
    Eli: eli,
    Guilty: guilty,
    Lokah: lokah,
    Romancham: romancham,
    Silence: silence,
  };

  
  const seatCount = seats && Array.isArray(seats) ? seats.length : 0;
  const ticketPrice = 180;
  const total = seatCount * ticketPrice;

  const handlePayment = async () => {
  if (seatCount === 0) {
    alert("Please select at least one seat before proceeding to payment.");
    return;
  }

  setIsProcessing(true);

  try {
    const token = localStorage.getItem("token");

    const response = await axios.post(
      "http://localhost:5000/api/bookings/book",
      {
        movie,
        theater,
        time,
        seats,
        totalAmount: total,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("Booking saved:", response.data);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        window.location.href = "/choosetheatre"; 
      }, 10000); 
    }, 1500);

  } catch (error) {
    console.error("Error booking ticket:", error);
    alert("Booking failed. Try again.");
    setIsProcessing(false);
  }
};


  return (
    <div className="payment-page">
      <h2 className="logo">
        Go<span className="highlight">Cine</span>
      </h2>

      <div className="payment-container">
       
        <div className="payment-left">
          {movie && (
            <>
              <img
                src={movieImages[movie]}
                alt={movie}
                className="payment-poster"
              />
              <div className="movie-info">
                <h2>{movie}</h2>
                <p>{theater}</p>
                <p>{time}</p>
                {seatCount > 0 && (
                  <p className="seat-info">
                    Seats: <strong>{seats.join(", ")}</strong>
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        
        <div className="payment-right">
          <h3>Payment Summary</h3>
          <div className="payment-summary">
            <p>
              <span>Ticket Price</span>
              <strong>₹{ticketPrice}</strong>
            </p>
            <p>
              <span>No. of Tickets</span>
              <strong>{seatCount}</strong>
            </p>
            <p className="total">
              <span>Total</span>
              <strong>₹{total}</strong>
            </p>
          </div>

          <button
            className="pay-button"
            onClick={handlePayment}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Process Payment"}
          </button>
        </div>
      </div>

      
      {isProcessing && (
        <div className="payment-dialog">
          <div className="dialog-box">
            <div className="loader"></div>
            <p style={{color:"white"}}>Processing Payment...</p>
          </div>
        </div>
      )}

    
      {isSuccess && (
        <>
          <Confetti />
          <div className="payment-dialog success"  >
            <div className="dialog-box success-box">
              <div className="ticket">
                <img
                src={movieImages[movie]}
                alt={movie}
                className="img-ticket"
              />
              <h3>{movie}</h3>
                <p>{theater}</p>
                <p>{time} | Seats: <strong>{seats.join(", ")}</strong></p>
              </div>
              <h2>Payment Successful!</h2>
              <p>Enjoy your movie</p>
              <p className="small-text">You have booked {seatCount} seats.</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
