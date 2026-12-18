
import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container py-5 mb-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-md-10 col-lg-9">
          <img
            src="/media/images/homeHero.png"
            alt="Open Zerodha Account"
            className="img-fluid mb-4"
            style={{ maxHeight: "350px", objectFit: "contain" }}
          />

          <h1 className="mt-3">Open a Zerodha account</h1>

          <p className="text-muted mt-3">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday
            and F&O trades.
          </p>

          <Link
            to="/signup"
            className="btn btn-primary fs-5 px-4 py-2 mt-3 mb-4"
          >
            Sign up for free
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
