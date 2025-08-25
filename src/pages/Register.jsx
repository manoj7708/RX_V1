import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Step1Logo from "./registerSteps/Step1Logo.jsx";
import RoleSelection from "./registerSteps/RoleSelection.jsx";
import RationCardStep from "./registerSteps/RationCardStep.jsx";
import MobilePasswordStep from "./registerSteps/MobilePasswordStep.jsx";
import AadhaarStep from "./registerSteps/AadhaarStep.jsx";
import { saveSession } from "../data/demoData"; // ✅ Correct path
import AadharDisplay from "./registerSteps/AadharDisplay.jsx";

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    role: "",
    rationNo: "",
    name: "",
    email: "",
    emailOtp: "",
    mobile: "",
    password: "",
    aadhaar: "",
    aadhaarOtp: ""
  });

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);

  const completeRegistration = () => {
    const newUser = {
      id: "U" + Date.now(),
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      rationNo: form.rationNo,
      role: form.role,
      password: form.password
    };

    saveSession({
      id: newUser.id,
      name: newUser.name,
      role: newUser.role,
      mobile: newUser.mobile
    });

    switch (newUser.role) {
      case "user":
        navigate("/user-dashboard");
        break;
      case "staff":
        navigate("/staff-dashboard");
        break;
      case "admin":
        navigate("/admin-dashboard");
        break;
      default:
        navigate("/login");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Register</h2>
      {step === 1 && <Step1Logo onNext={next} />}
     
      {step === 2 && (
        <RationCardStep form={form} setForm={setForm} onNext={next} onBack={back} />
      )}
      {step === 3 && (
        <MobilePasswordStep form={form} setForm={setForm} onNext={next} onBack={back} />
      )}
      
      {step === 4 && (
  <AadharDisplay onComplete={next} />
)}

      {step ===5 && (
        <AadhaarStep form={form} setForm={setForm} onBack={back} onComplete={completeRegistration} />
      )}
    </div>
  );
}
