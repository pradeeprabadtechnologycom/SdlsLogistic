import React from "react";
import "../css/ClientPage.css";

import brand1 from "../assets/logo.png";
import brand2 from "../assets/logo.png"
import brand3 from "../assets/logo.png"
import brand4 from"../assets/logo.png"
import brand5 from "../assets/logo.png"
import brand6 from "../assets/logo.png"

const ClientsPage = () => {
  const logos = [brand1, brand2, brand3, brand4, brand5, brand6];

  return (
    <div className="clients-page">

      {/* 🔵 HERO SECTION */}
      <div className="clients-banner">
        <h1 className="fw-bold">Our Valued Clients</h1>
        <p>
          SDLS Logistic is trusted by leading businesses across India for fast, secure,
          and reliable logistics solutions.
        </p>
      </div>

      {/* 🟦 LOGOS SECTION */}
      <div className="clients-container">
        <h2 className="section-heading">Trusted by Top Brands</h2>

        <div className="logos-grid">
          {logos.map((logo, index) => (
            <div className="logo-box" key={index}>
              <img src={logo} alt={`Client ${index}`} />
            </div>
          ))}
        </div>
      </div>

      {/* 🟦 BRAND HIGHLIGHT SECTION */}
      <div className="brand-highlight">
        <h2>Why Businesses Trust SDLS Logistic</h2>

        <div className="highlight-grid">
          <div className="highlight-card">
            <h3>Pan India Network</h3>
            <p>Delivering across 25,000+ pin codes with guaranteed service.</p>
          </div>

          <div className="highlight-card">
            <h3>Secure & Fast</h3>
            <p>Quick deliveries with real-time tracking and safe handling.</p>
          </div>

          <div className="highlight-card">
            <h3>Affordable Solutions</h3>
            <p>Competitive pricing for startups to enterprise-level clients.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ClientsPage;
