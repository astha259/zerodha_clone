
import React from "react";

function Hero() {
  return (
    <div className="container border-bottom mb-4 mb-md-5 px-3">
      <div className="text-center mt-4 mt-md-5 py-4 py-md-5 px-2 px-md-5">
        <h1 className="fs-2 fs-md-1">Zerodha Products</h1>

        <h3 className="text-muted mt-3 fs-5">
          Sleek, modern, and intuitive trading platforms
        </h3>

        <p className="mt-3 mb-4 mb-md-5">
          Check out our{" "}
          <a href="/" style={{ textDecoration: "none" }}>
            investment offerings{" "}
            <i className="fa-solid fa-arrow-right-long"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
