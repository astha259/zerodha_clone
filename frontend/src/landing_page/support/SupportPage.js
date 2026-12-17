
import React, { useState } from "react";
import Hero from "./Hero";
import CreateTicket from "./CreateTicket";

function SupportPage() {
  const [search, setSearch] = useState("");

  return (
    <div>
      <style>{`

        /* Support Header */

        .support-hero {
          background-color: #f7f7f7;
          padding: 35px 0;
        }

        .support-hero h2 {
          font-size: 30px;
          font-weight: 500;
          color: #424242;
          margin: 0;
        }

        .support-hero .btn {
          background-color: #387ed1;
          border: none;
          border-radius: 4px;
          padding: 9px 16px;
          font-weight: 500;
          white-space: nowrap;
        }

        /* Search Bar */

        .support-search {
          display: flex;
          align-items: center;
          background-color: white;
          border: 1px solid #e0e0e0;
          border-radius: 4px;
          padding: 14px 20px;
          height: 53px;
          box-sizing: border-box;
        }

        .support-search i {
          color: #555;
          margin-right: 15px;
          flex-shrink: 0;
        }

        .support-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          font-size: 14px;
          background: transparent;
        }

        /* Main Content */

        .support-content {
          margin-top: 42px;
          margin-bottom: 35px;
        }

        /* Categories */

        .support-category {
          border: 1px solid #e8e8e8;
          margin-bottom: 24px;
          background-color: white;
        }

        .support-category summary {
          display: flex;
          align-items: center;
          min-height: 53px;
          cursor: pointer;
          list-style: none;
        }

        .support-category summary::-webkit-details-marker {
          display: none;
        }

        .category-icon {
          width: 53px;
          height: 53px;
          background-color: #f6fbff;
          color: #387ed1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
          flex-shrink: 0;
        }

        .category-name {
          flex: 1;
          min-width: 0;
          padding: 10px;
          color: #424242;
          font-size: 16px;
        }

        .category-arrow {
          color: #387ed1;
          margin: 0 17px;
          font-size: 13px;
          flex-shrink: 0;
          transition: transform 0.2s ease;
        }

        .support-category[open] .category-arrow {
          transform: rotate(180deg);
        }

        .category-questions {
          padding: 15px 25px;
          border-top: 1px solid #eee;
        }

        .category-questions p {
          margin: 10px 0;
        }

        .category-questions a {
          color: #387ed1;
          text-decoration: none;
        }

        /* Announcements */

        .support-news {
          background-color: #fff4e5;
          border-left: 6px solid #ff9800;
          padding: 14px 16px;
          margin-bottom: 17px;
        }

        .support-news ul {
          margin: 0;
          padding-left: 17px;
        }

        .support-news li {
          margin-bottom: 10px;
          color: #387ed1;
          font-size: 14px;
          line-height: 1.6;
        }

        .support-news li:last-child {
          margin-bottom: 0;
        }

        .support-news a {
          color: #387ed1;
        }

        /* Quick Links */

        .quick-links {
          border: 1px solid #eee;
        }

        .quick-links h6 {
          background-color: #f5f5f5;
          padding: 14px 16px;
          margin: 0;
          font-size: 14px;
          color: #424242;
        }

        .quick-links a {
          display: block;
          padding: 13px 16px;
          border-top: 1px solid #eee;
          color: #387ed1;
          font-size: 14px;
          text-decoration: none;
        }

        /* Tablet */

        @media (max-width: 991px) {
          .support-content {
            margin-top: 30px;
          }
        }

        /* Mobile */

        @media (max-width: 576px) {
          .support-hero {
            padding: 25px 0;
          }

          .support-hero h2 {
            font-size: 24px;
          }

          .support-search {
            padding: 12px;
          }

          .support-search input {
            font-size: 12px;
          }

          .support-content {
            margin-top: 25px;
            margin-bottom: 25px;
          }

          .support-category {
            margin-bottom: 15px;
          }

          .support-category summary {
            min-height: 50px;
          }

          .category-icon {
            width: 45px;
            height: 50px;
          }

          .category-name {
            font-size: 14px;
          }

          .category-arrow {
            margin: 0 12px;
          }

          .category-questions {
            padding: 12px 15px;
          }

          .category-questions a {
            font-size: 13px;
          }

          .support-news,
          .quick-links {
            font-size: 13px;
          }
        }

      `}</style>

      <Hero
        search={search}
        setSearch={setSearch}
      />

      <CreateTicket search={search} />
    </div>
  );
}

export default SupportPage;
