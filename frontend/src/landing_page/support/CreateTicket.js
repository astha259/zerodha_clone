
import React from "react";

function CreateTicket({ search }) {
  const categories = [
    {
      name: "Account Opening",
      icon: "fa-circle-plus",
      questions: [
        "How do I open a Zerodha account?",
        "What documents are required to open an account?",
        "How can I track my account opening?",
      ],
    },
    {
      name: "Your Zerodha Account",
      icon: "fa-circle-user",
      questions: [
        "How do I login to my account?",
        "How do I reset my password?",
        "How can I change my mobile number?",
      ],
    },
    {
      name: "Kite",
      icon: "fa-circle-chevron-left",
      questions: [
        "What is Kite?",
        "How do I place an order?",
        "How can I view my holdings?",
      ],
    },
    {
      name: "Funds",
      icon: "fa-indian-rupee-sign",
      questions: [
        "How do I add funds?",
        "How can I withdraw funds?",
      ],
    },
    {
      name: "Console",
      icon: "fa-circle-dot",
      questions: [
        "What is Console?",
        "How do I download my reports?",
      ],
    },
    {
      name: "Coin",
      icon: "fa-circle",
      questions: [
        "What is Coin?",
        "How do I invest in mutual funds?",
      ],
    },
  ];

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase()) ||
    category.questions.some((question) =>
      question.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="container support-content px-3 px-md-4">
      <div className="row g-4">

        {/* Left Side - Support Categories */}
        <div className="col-12 col-lg-8">
          {filteredCategories.map((category, index) => (
            <details className="support-category" key={index}>
              <summary>
                <span className="category-icon">
                  <i className={`fa-solid ${category.icon}`}></i>
                </span>

                <span className="category-name">
                  {category.name}
                </span>

                <i className="fa-solid fa-chevron-down category-arrow"></i>
              </summary>

              <div className="category-questions">
                {category.questions.map((question, i) => (
                  <p key={i}>
                    <a href="#">{question}</a>
                  </p>
                ))}
              </div>
            </details>
          ))}

          {filteredCategories.length === 0 && (
            <p className="text-muted text-center mt-4">
              No results found.
            </p>
          )}
        </div>

        {/* Right Side - News and Quick Links */}
        <div className="col-12 col-lg-4">
          <div className="support-news mb-4">
            <ul>
              <li>
                <a href="#">
                  Trading holiday on account of Guru Nanak Jayanti on November
                  24, 2026
                </a>
              </li>

              <li>
                <a href="#">
                  Latest Intraday leverages and Square-off timings
                </a>
              </li>
            </ul>
          </div>

          <div className="quick-links">
            <h6>Quick links</h6>

            <a href="#">1. Track account opening</a>
            <a href="#">2. Track segment activation</a>
            <a href="#">3. Intraday margins</a>
            <a href="#">4. Kite user manual</a>
            <a href="#">5. Learn how to create a ticket</a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CreateTicket;
