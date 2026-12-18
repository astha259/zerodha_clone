import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container px-3 px-md-5 py-4 py-md-5 mb-4 mb-md-5">
      <div className="row text-center justify-content-center">
        <div className="col-12">
          <img
            src="/media/images/homeHero.png"
            alt="Zerodha investment platform"
            className="img-fluid mb-4 mb-md-5"
          />
        </div>

        <h1 className="mt-3 mt-md-4 fs-2 fs-md-1">
          Invest in everything
        </h1>

        <p className="fs-6 fs-md-5">
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
        </p>

        <div className="col-12">
          <Link to="/signup" className="text-decoration-none">
            <button className="btn btn-primary fs-6 fs-md-5 px-4 py-2 mb-4">
              Sign up for free
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
