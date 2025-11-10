import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import ChooseTheater from "./pages/ChooseTheater";
import About from "./components/About";
import SeatSelection from "./pages/SeatSelection";
import Payment from "./pages/Payment";
import Actor from "./pages/Actor";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/Dashboard";
import UploadMovie from "./pages/Admin/UploadMovie";
import GetBookings from "./pages/Admin/GetBookings";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/home" element={<Home />} />
        <Route path="/choosetheatre" element={<ProtectedRoute><ChooseTheater /></ProtectedRoute>} />
        <Route path="/seatselection" element={<ProtectedRoute><SeatSelection/></ProtectedRoute>}/>
        <Route path="/payment" element={<ProtectedRoute><Payment/></ProtectedRoute>}/>
        <Route path="/actor" element={<ProtectedRoute><Actor /></ProtectedRoute>} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/dashboard" element={<ProtectedRoute><AdminDashboard/></ProtectedRoute>} />
        <Route path="/upload" element={<ProtectedRoute><UploadMovie/></ProtectedRoute>} />
        <Route path="/getbookings" element={<ProtectedRoute><GetBookings/></ProtectedRoute>} />
        </Routes>
    </Router>
  );
}