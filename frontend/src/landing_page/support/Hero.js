
import React from "react";

function Hero({ search, setSearch }) {
  return (
    <section className="support-hero">
      <div className="container px-3 px-md-4">

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
          <h2 className="mb-0">Support Portal</h2>

          <button className="btn btn-primary">
            My tickets
          </button>
        </div>

        <div className="support-search d-flex align-items-center w-100">
          <i className="fa-solid fa-magnifying-glass"></i>

          <input
            type="text"
            placeholder="Eg: How do I open my account, How do I activate F&O..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
