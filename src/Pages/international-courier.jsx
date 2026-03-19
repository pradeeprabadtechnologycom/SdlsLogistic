import React from "react";
import { useNavigate } from "react-router-dom";

import "../css/International-Courier.css"; // custom CSS file
import hero from "../assets/hero.png";
import Simplified from "../assets/Image/Simplified-Custom-Clearance.png"
import international from "../assets/Image/fast-international-Delivery-Service.jpg"
import instant from "../assets/Image/get-instant-updates.jpg"
import Business from "../assets/Image/Global-Business-Outreach.png"
import secure from "../assets/Image/secure-your-shipment .png"
import Global from "../assets/Image/dedicated-account-manager.jpg"

const steps = [
  {
    id: "01",
    img: "/Image/step1.png",
    text: "Fill the final form to schedule your pickup.",
    position: "up",
  },
  {
    id: "02",
    img: "/Image/step2.png",
    text: "Make a payment online, and your parcel will be dispatched within 24 hours.",
    position: "down",
  },
  {
    id: "03",
    img: "/Image/step3.png",
    text: "Within 48 hours of scheduling pickup, we will come to your doorstep.",
    position: "up",
  },
  {
    id: "04",
    img: "/Image/step4.png",
    text: "After documentation, we will proceed your shipment with courier partners.",
    position: "down",
  },
];

const InternationalCourier = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="hero-wrapper">
        <div className="container py-5">
          <div className="row align-items-center">
            {/* LEFT TEXT SECTION */}
            <div className="col-md-6 text-white hero-text">
              <h1 className="fw-bold hero-titles">
                International Shipping to <br />
                <span className="highlights">190+ Countries</span> with
                <br />
                multiple courier partners
              </h1>

              <p className="mt-3 lead">
                Expand your business across boundaries.
              </p>

              <div className="mt-4 d-flex gap-3">
                {/* Filled Button */}
                <button
                  className="btn btn-lg px-4"
                  style={{
                    backgroundColor: "black",
                    borderColor: "black",
                    color: "#fff",
                  }}
                >
                  Get Started
                </button>

                {/* Outline Button */}
                <button
                  className="btn btn-outline btn-lg px-4"
                  style={{ borderColor: "black", color: "black" }}
                >
                  Get a Free Quote
                </button>
              </div>
            </div>

            {/* RIGHT IMAGE SECTION */}
            <div className="col-md-6 text-center mt-4 mt-md-0">
              <img src={hero} alt="Global Shipping" className="hero-image" />
            </div>
          </div>
        </div>
      </div>
      <section className="benefits-section py-5">
        <div className="container text-center">
          {/* Heading */}
          <h2 className="fw-light section-subtitle">Benefits of</h2>
          <h1 className="fw-bold section-title">
            Our International Shipping Services
          </h1>

          {/* 3 Columns */}
          <div className="row mt-5 text-start">
            {/* Express */}
            <div className="col-md-4 mb-4">
              <h3 className="fw-bold mb-3">Express</h3>
              <ul className="benefits-list">
                <li>Pan-India pickup across 29,000+ PIN codes</li>
                <li>Pre-shipment Rate Calculator</li>
                <li>Comprehensive Shipping Dashboard & Booking Platform</li>
              </ul>
            </div>

            {/* Air */}
            <div className="col-md-4 mb-4">
              <h3 className="fw-bold mb-3">Air</h3>
              <ul className="benefits-list">
                <li>
                  Support with Customs Clearance & Regulatory Documentation
                </li>
                <li>Exclusive no off-load transit</li>
                <li>5 to 7 Days TAT from Indian cities</li>
              </ul>
            </div>

            {/* Sea */}
            <div className="col-md-4 mb-4">
              <h3 className="fw-bold mb-3">Sea</h3>
              <ul className="benefits-list">
                <li>Customs clearance and regulatory documentation</li>
                <li>Smooth Transport for Heavy shipments</li>
                <li>45 Days TAT from India</li>
              </ul>
            </div>
          </div>

          {/* Bottom Button */}
          <div className="text-center mt-4">
            <button
              className="btn btn-lg px-5 start-btn"
              style={{
                backgroundColor: "black",
                borderColor: "black",
                color: "#fff",
              }}
            >
              Start Shipping
            </button>
          </div>
        </div>
      </section>

      <div className="international-page">
        {/* 1️⃣ Simplified Custom Clearance */}
        <section className="section-wrapper py-5">
          <div className="container">
            <div className="row align-items-center section-row">
              <div className="col-lg-6 col-md-6 mb-4 ">
                <h2 className="section-title">Simplified Custom Clearance</h2>
                <p className="section-desc">
                  Get easy cross-border shipments, with transparent billing &
                  tax compliance, and smooth paperwork process.
                </p>
                <button className="dark-btn " onClick={() => navigate("/contactUs")}>Connect With Expert</button>
              </div>

              <div className="col-lg-6 col-md-6 text-center">
                <img
                  src={Simplified}
                  className="section-img"
                  alt="Simplified Custom Clearance"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2️⃣ Fast International Delivery */}
        <section className="section-wrapper py-5">
          <div className="container">
            <div className="row align-items-center section-row flex-md-row-reverse">
              <div className="col-lg-6 col-md-6 mb-4 mb-md-0">
                <h2 className="section-title">
                  Fast International Delivery Service
                </h2>
                <p className="section-desc">
                  Your orders undergo automated processes, enhancing the
                  efficiency of delivering your cross-border shipment orders.
                </p>
                <button className="dark-btn " onClick={() => navigate("/contactUs")}>Connect With Expert</button>
              </div>

              <div className="col-lg-6 col-md-6 text-center">
                <img
                  src={international}
                  className="section-img"
                  alt="Fast International Delivery"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3️⃣ Get Instant Updates */}
        <section className="section-wrapper py-5">
          <div className="container">
            <div className="row align-items-center section-row">
              <div className="col-lg-6 col-md-6 mb-4 mb-md-0">
                <h2 className="section-title">Get Instant Updates</h2>
                <p className="section-desc">
                  Connect to your clients anytime and anywhere they are. Keep
                  them updated and assured at every stage through our dashboard.
                </p>
                <button className="dark-btn">Track a Shipment</button>
              </div>

              <div className="col-lg-6 col-md-6 text-center">
                <img
                  src={instant}
                  className="section-img"
                  alt="Instant Updates"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4️⃣ Global Business Outreach */}
        <section className="section-wrapper py-5">
          <div className="container">
            <div className="row align-items-center section-row flex-md-row-reverse">
              <div className="col-lg-6 col-md-6 mb-4 mb-md-0">
                <h2 className="section-title">Global Business Outreach</h2>
                <p className="section-desc">
                  Accelerate your journey to global success. Expand your
                  customer reach with our extensive courier network covering
                  over 190 countries.
                </p>
                <button className="dark-btn">Connect With Expert</button>
              </div>

              <div className="col-lg-6 col-md-6 text-center">
                <img
                  src={Business}
                  className="section-img"
                  alt="Global Business"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5️⃣ Secure Your Shipment */}
        <section className="section-wrapper py-5">
          <div className="container">
            <div className="row align-items-center section-row">
              <div className="col-lg-6 col-md-6 mb-4 mb-md-0">
                <h2 className="section-title">Secure Your Shipment</h2>
                <p className="section-desc">
                  Ensure the safety of your shipments by reducing risks of any
                  damage during transit, with our advanced security cover.
                </p>
                <button className="dark-btn">Track a Shipment</button>
              </div>

              <div className="col-lg-6 col-md-6 text-center">
                <img
                  src={secure}
                  className="section-img"
                  alt="Secure Shipment"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6️⃣ Dedicated Account Manager */}
        <section className="section-wrapper py-5">
          <div className="container">
            <div className="row align-items-center section-row flex-md-row-reverse">
              <div className="col-lg-6 col-md-6 mb-4 mb-md-0">
                <h2 className="section-title">Dedicated Account Manager</h2>
                <p className="section-desc">
                  Book your cross-border shipments with us and relax, knowing
                  our experts provide full end-to-end support throughout your
                  shipping journey.
                </p>
                <button className="dark-btn">Connect With Expert</button>
              </div>

              <div className="col-lg-6 col-md-6 text-center">
                <img
                  src={Global}
                  className="section-img"
                  alt="Account Manager"
                />
              </div>
            </div>
          </div>
        </section>
      </div>



      <section className="how-wrapper">
        <div className="container text-center">

          <h2 className="how-title">How It Works</h2>

          {/* --- TOP IMAGES ROW --- */}
          <div className="row top-image-row">
            {steps.map((step, i) => (
              <div className="col-lg-3 col-md-3 col-6" key={i}>
                <img src={step.img} className="step-img" alt="" />
              </div>
            ))}
          </div>

          {/* --- TIMELINE (LINE + CIRCLES) --- */}
          <div className="timeline-wrapper">
            <div className="timeline-line"></div>

            <div className="timeline-circles">
              {steps.map((step, i) => (
                <div className="timeline-circle" key={i}>
                  {step.id}
                </div>
              ))}
            </div>
          </div>

          {/* --- TEXT ROW --- */}
          <div className="row text-row">
            {steps.map((step, i) => (
              <div className="col-lg-3 col-md-3 col-12 step-text-block" key={i}>
                <p className="step-text">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
        <hr />
      </section>
    </>
  );
};

export default InternationalCourier;
