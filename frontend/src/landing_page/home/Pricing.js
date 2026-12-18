
import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container px-3 px-md-5 py-4">
      <div className="row align-items-center">
        <div className="col-12 col-md-4 p-3 p-md-5">
          <h1 className="mb-3 fs-3 fs-md-2">Unbeatable pricing</h1>

          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>

          <Link to="/pricing" className="text-decoration-none">
            See pricing <i className="fa-solid fa-arrow-right-long"></i>
          </Link>
        </div>

        <div className="col-12 col-md-8 p-3">
          <div className="row text-center">
            <div className="col-12 col-sm-4 mb-4 mb-sm-0">
              <img
                src="/media/images/pricing-eq.svg"
                alt="Free Account Opening"
                className="img-fluid mb-2"
              />
              <p>Free account opening</p>
            </div>

            <div className="col-12 col-sm-4 mb-4 mb-sm-0">
              <img
                src="/media/images/pricing-eq.svg"
                alt="Free Equity Delivery"
                className="img-fluid mb-2"
              />
              <p>Free equity delivery and direct mutual funds</p>
            </div>

            <div className="col-12 col-sm-4">
              <img
                src="/media/images/other-trades.svg"
                alt="Intraday and F&O"
                className="img-fluid mb-2"
              />
              <p>Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
