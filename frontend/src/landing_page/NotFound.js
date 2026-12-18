
import React from "react";

function NotFound() {
  return (
    <div className="container py-5 mb-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-md-10 col-lg-8">
          <img
            src="/media/images/homeHero.png"
            alt="Page Not Found"
            className="img-fluid mb-4"
            style={{ maxHeight: "350px", objectFit: "contain" }}
          />

          <h1 className="mt-3">404 Not Found</h1>

          <p className="text-muted">
            Sorry, the page you are looking for does not exist.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
