import React, { useState } from "react";
import axios from "axios";
import "./Signup.css"; // Import the CSS file for styling

function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await axios.post("https://zerodha-clone-q8cd.onrender.com/signup", {
        fullName: fullName,
        mobile: mobile,
        email: email,
        password: password,
      });

      alert(response.data.message);
      window.location.href = "/login";
    } catch (error) {
      alert(error.response?.data?.message || "Signup failed!");
    }
  };
  return (
  <div className="signup-container">
    <div className="signup-card">
      <h1>Sign Up</h1>
      <p>Create your account to get started.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">Sign Up</button>
        <p className="login-link">
  Already have an account?{" "}
  <a href="/login">Login</a>
</p>
      </form>
    </div>
  </div>
);
}

export default Signup;
