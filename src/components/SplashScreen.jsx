import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/splash.css';
import logo from '../assets/a.png'; // adjust path if needed
 
const SplashScreen = () => {
  const navigate = useNavigate();
 
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/roleselection'); // ✅ redirect to register after splash
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);
 
  return (
    <div className="splash-container">
      <img src={logo} alt="RationX" className="splash-logo" />
      <h1 className="splash-title">Welcome to RationX</h1>
    </div>
  );
};
 
export default SplashScreen;
 