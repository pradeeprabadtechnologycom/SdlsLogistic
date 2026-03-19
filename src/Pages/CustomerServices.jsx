import React from "react";
import "../css/CustomerServices.css";
import service1 from "../assets/service_01.webp";
import service2 from "../assets/service_02.webp";
import service3 from "../assets/service_03.webp";
import service4 from "../assets/service_04.webp";
import service5 from "../assets/service_05.webp";
import service6 from "../assets/service_06.webp";

const timelineData = [
  {
    title: "Real-Time Tracking",
    year: "2026 - Present",
    desc: "Track your trekking shipments and equipment in real-time using our GPS-enabled logistics system.",
    img: service1,
  },
  {
    title: "Booking and Scheduling",
    year: "2026 - Present",
    desc: "Easily plan and manage trekking cargo, gear pickup, and delivery schedules online.",
    img: service2,
  },
  {
    title: "Multiple Payment Options",
    year: "2026 - Present",
    desc: "Pay securely through multiple methods including cards, UPI, and digital wallets.",
    img: service3,
  },
  {
    title: "Courier Ratings",
    year: "2026 - Present",
    desc: "View trusted courier partners with verified ratings and reviews from fellow trekkers.",
    img: service4,
  },
  {
    title: "Customer Support",
    year: "2026 - Present",
    desc: "24/7 live support for all your trekking logistics and emergency assistance needs.",
    img: service5,
  },
  {
    title: "User Registration",
    year: "2026 - Present",
    desc: "Sign up to manage your bookings, track history, and save routes for future treks.",
    img: service6,
  },
];

const Timeline = () => {
  return (
    <section className="timeline-section py-4">
      <div className="container">
        {/* Eyebrow Title */}
        {/* <div className="eyebrow text-center mb-4">Benefits to Customers</div> */}
        <h2 className="timeline-title text-center fw-bold mb-5">
          Benefits to Cust<span className="features">omers Features</span> 
        </h2>

        {/* Timeline */}
        <div className="timeline">
          {timelineData.map((item, index) => (
            <div
              key={index}
              className={`container-box ${
                index % 2 === 0 ? "left-container" : "right-container"
              }`}
            >
              <img src={item.img} alt={item.title} className="timeline-img" />
              <div className="text-box">
                <h2>{item.title}</h2>
                <small>{item.year}</small>
                <p>{item.desc}</p>
                <span
                  className={
                    index % 2 === 0
                      ? "left-arrow"
                      : "right-arrow"
                  }
                ></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
