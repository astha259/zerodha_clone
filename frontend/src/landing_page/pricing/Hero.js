
import React from "react";

function Hero() {
  return (
    <div className="container px-3 px-md-5">
      {/* Page Heading */}
      <div className="row py-4 py-md-5 mt-3 mt-md-5 border-bottom text-center">
        <h1 className="fs-2">Charges</h1>
        <h3 className="text-muted mt-3 fs-5">
          List of all charges and taxes
        </h3>
      </div>

      {/* Pricing Sections */}
      <div className="row py-4 py-md-5 mt-3 mt-md-5 text-center">

        <div className="col-12 col-sm-6 col-md-4 p-3 p-md-4">
          <img
            src="/media/images/pricingEquity.svg"
            alt="Free equity delivery"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <h2 className="fs-4">Free equity delivery</h2>
          <p className="text-muted">
            All equity delivery investments (NSE, BSE), are absolutely free —
            ₹ 0 brokerage.
          </p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 p-3 p-md-4">
          <img
            src="/media/images/intradayTrades.svg"
            alt="Intraday and F&O trades"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <h2 className="fs-4">Intraday and F&O trades</h2>
          <p className="text-muted">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
            Flat ₹20 on all option trades.
          </p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 p-3 p-md-4">
          <img
            src="/media/images/pricingEquity.svg"
            alt="Free direct mutual funds"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <h2 className="fs-4">Free direct MF</h2>
          <p className="text-muted">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;
