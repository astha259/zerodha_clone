
import React from "react";

function Awards() {
  return (
    <div className="container mt-4 mt-md-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 p-3 p-md-5 text-center">
          <img
            src="/media/images/largestBroker.svg"
            alt="Largest stock broker"
            className="img-fluid"
          />
        </div>

        <div className="col-12 col-md-6 p-3 p-md-5 mt-2 mt-md-5">
          <h1 className="mb-3 mb-md-5 fs-3 fs-md-2">
            Largest stock Broker in India
          </h1>

          <p>
            Zerodha is the largest stock broker in India with over 6 million
            clients. We pioneered discount broking in India and have
            consistently been at the forefront of technology and innovation.
          </p>

          <div className="row">
            <div className="col-6">
              <ul>
                <li><p>Futures and Options</p></li>
                <li><p>Commodity derivatives</p></li>
                <li><p>Currency derivatives</p></li>
              </ul>
            </div>

            <div className="col-6">
              <ul>
                <li><p>Stocks & IPOs</p></li>
                <li><p>Direct mutual funds</p></li>
                <li><p>Bonds and Govt. Securities</p></li>
              </ul>
            </div>
          </div>

          <img
            src="/media/images/pressLogos.png"
            alt="Press logos"
            className="img-fluid"
            style={{ width: "90%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
