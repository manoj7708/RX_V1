import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Otp from "./pages/Otp";
import AdminDashboard from "./pages/Dashboard/AdminDashboard.jsx";
import UserDashboard from "./pages/Dashboard/UserDashboard.jsx";
import StaffDashboard from "./pages/Dashboard/StaffDashboard.jsx";
import SplashScreen from "./components/SplashScreen.jsx";
import RoleSelection from "./pages/registerSteps/RoleSelection.jsx";

 
export default function App() {
  
  return (
    <Routes>
      {/* Auth Pages (No Navbar) */}
      <Route path="/" element={<SplashScreen />} />
      <Route path="/roleselection" element={<RoleSelection />} />
       <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/otp" element={<Otp />} />
 
      {/* Dashboards (With Navbar) */}
      <Route
        path="/admin-dashboard"
        element={
          <>
            <Navbar />
            <AdminDashboard />
          </>
        }
      />
      <Route
        path="/user-dashboard"
        element={
          <>
            <Navbar />
            <UserDashboard />
          </>
        }
      />
      <Route
        path="/staff-dashboard"
        element={
          <>
            <Navbar />
            <StaffDashboard />
          </>
        }
      />
    </Routes>
    
  );
}
 