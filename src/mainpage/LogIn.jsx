import React from "react";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="auth-overlay">
      <form className="auth-card">
        <button
          type="button"
          className="auth-close"
          onClick={() => navigate("/")}
        >
          ×
        </button>

        <h2 className="auth-title">Welcome Back</h2>

        <input type="email"    placeholder="Email Address" className="auth-input" required />
        <input type="password" placeholder="Password"      className="auth-input" required />

        <button className="auth-submit">Log&nbsp;In</button>
      </form>
    </div>
  );
}
