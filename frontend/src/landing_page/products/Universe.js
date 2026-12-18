
import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container mt-4 mt-md-5 px-3 px-md-5">
      <div className="row text-center">

        <h1 className="mt-4 mt-md-5 text-muted fs-2">
          The Zerodha Universe
        </h1>

        <p className="text-muted mt-3 fs-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-12 col-sm-6 col-md-4 p-3 mt-4 mt-md-5">
          <img
            src="/media/images/zerodhafundhouse.png"
            alt="Zerodha Fund House"
            className="img-fluid"
            style={{ width: "60%" }}
          />
          <p className="text-muted mt-3">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 p-3 mt-4 mt-md-5">
          <img
            src="/media/images/sensibullLogo.svg"
            alt="Sensibull"
            className="img-fluid"
            style={{ width: "50%" }}
          />
          <p className="text-muted mt-3">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 p-3 mt-4 mt-md-5">
          <img
            src="/media/images/tijori.svg"
            alt="Tijori"
            className="img-fluid"
            style={{ width: "50%" }}
          />
          <p className="text-muted mt-3">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 p-3 mt-4 mt-md-5">
          <img
            src="/media/images/streakLogo.png"
            alt="Streak"
            className="img-fluid"
            style={{ width: "50%" }}
          />
          <p className="text-muted mt-3">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 p-3 mt-4 mt-md-5">
          <img
            src="/media/images/smallcaseLogo.png"
            alt="Smallcase"
            className="img-fluid"
            style={{ width: "50%" }}
          />
          <p className="text-muted mt-3">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 p-3 mt-4 mt-md-5">
          <img
            src="/media/images/dittoLogo.png"
            alt="Ditto"
            className="img-fluid"
            style={{ width: "30%" }}
          />
          <p className="text-muted mt-3">
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>

        <div className="col-12 mb-5 mt-4">
          <Link
            to="/signup"
            className="btn btn-primary fs-5 px-5 py-2"
          >
            Signup Now
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Universe;
