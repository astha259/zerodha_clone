import React from "react";
import axios from "axios";

import Menu from "./Menu";

const TopBar = () => {
  const handleLogout = async () => {
    try {
      await axios.post(
        "https://zerodha-clone-q8cd.onrender.com/logout",
        {},
        { withCredentials: true },
      );

     window.location.href = "https://zerodha-clone-kohl.vercel.app/login";
    } catch (error) {
      alert("Logout failed!");
    }
  };
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">{100.2} </p>
          <p className="percent"> </p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">{100.2}</p>
          <p className="percent"></p>
        </div>
      </div>

      <Menu onLogout={handleLogout} />
    </div>
  );
};

export default TopBar;
