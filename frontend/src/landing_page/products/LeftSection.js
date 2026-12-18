
import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  linkText,
  linkURL,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-4 mt-md-5 px-3 px-md-5">
      <div className="row align-items-center">

        {/* Product Image */}
        <div className="col-12 col-md-6 text-center p-3 p-md-4">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "100%" }}
          />
        </div>

        {/* Product Details */}
        <div className="col-12 col-md-6 p-3 p-md-5">
          <h1 className="fs-2">{productName}</h1>

          <p className="text-muted mt-3">
            {productDescription}
          </p>

          {/* Try Demo and Learn More */}
          {(tryDemo || learnMore) && (
            <div className="d-flex flex-wrap gap-3 mt-3">
              {tryDemo && (
                <a href={tryDemo} style={{ textDecoration: "none" }}>
                  Try Demo <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              )}

              {learnMore && (
                <a href={learnMore} style={{ textDecoration: "none" }}>
                  Learn More <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              )}
            </div>
          )}

          {/* Custom Link */}
          {linkText && linkURL && (
            <div className="mt-3">
              <a href={linkURL} style={{ textDecoration: "none" }}>
                {linkText} <i className="fa-solid fa-arrow-right-long"></i>
              </a>
            </div>
          )}

          {/* Google Play and App Store */}
          {(googlePlay || appStore) && (
            <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
              {googlePlay && (
                <a href={googlePlay}>
                  <img
                    src="/media/images/googlePlayBadge.svg"
                    alt="Google Play"
                    style={{ maxWidth: "140px", width: "100%" }}
                  />
                </a>
              )}

              {appStore && (
                <a href={appStore}>
                  <img
                    src="/media/images/appStoreBadge.svg"
                    alt="App Store"
                    style={{ maxWidth: "140px", width: "100%" }}
                  />
                </a>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default LeftSection;
