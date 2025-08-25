import React, { useEffect } from "react";
import "../../styles/AadharDisplay.css";

export default function AadharDisplay({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof onComplete === "function") {
        onComplete(); // Move to Step 5
      }
    }, 4000); // 4 seconds delay

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="aadhar-container">
      <div className="aadhar-box">
        <div className="loader"></div>
        <h2>Authenticating your Aadhar for KYC...</h2>
        <p>Please wait while we verify your identity.</p>
      </div>
    </div>
  );
}
