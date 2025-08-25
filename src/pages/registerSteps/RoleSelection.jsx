

import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Form.css";

export default function RoleSelection({ setForm }) {
  const navigate = useNavigate();

  const pick = (value) => {
    if (typeof setForm === "function") {
      setForm((prevForm) => ({ ...prevForm, role: value }));
    }

    if (value === "user") {
      navigate("/login");
    } else {
      alert(`Selected role: ${value}`);
    }
  };

  return (
    <div className="form-box">
      <div className="step-sub">Choose your role</div>
      <div className="role-circles">
        <div className="role-circle user" onClick={() => pick("user")}>
          User
        </div>
        <div className="role-circle staff" onClick={() => pick("staff")}>
          Staff
        </div>
        <div className="role-circle admin" onClick={() => pick("admin")}>
          Admin
        </div>
      </div>
    </div>
  );
}
