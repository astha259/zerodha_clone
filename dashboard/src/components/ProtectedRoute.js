import React, { useEffect, useState } from "react";
import axios from "axios";

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    axios
      .get("https://zerodha-clone-q8cd.onrender.com/checkAuth", {
        withCredentials: true,
      })
      .then((response) => {
        setIsAuthenticated(response.data.isAuthenticated);
      })
      .catch(() => {
        setIsAuthenticated(false);
      });
  }, []);

  if (isAuthenticated === null) {
    return <h2>Checking authentication...</h2>;
  }

  if (isAuthenticated === false) {
    window.location.href = "https://zerodha-clone-kohl.vercel.app/login";
    return null;
  }

  return children;
}

export default ProtectedRoute;