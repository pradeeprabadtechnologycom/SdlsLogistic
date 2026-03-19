import React from "react";
import {
  FaClipboardCheck,
  FaCog,
  FaTruckMoving,
  FaShippingFast,
  FaBoxOpen,
  FaAngleDoubleRight,
} from "react-icons/fa";
import "../css/OrderStatus.css";

const steps = [
  {
    icon: <FaClipboardCheck />,
    title: "Manifest",
    desc: "Shipment confirmed and prepared for immediate movement.",
  },
  {
    icon: <FaCog />,
    title: "Processing",
    desc: "Order confirmed and under preparation for dispatch.",
  },
  {
    icon: <FaTruckMoving />,
    title: "In Transit",
    desc: "Shipment has departed and is currently en route to the delivery location.",
  },
  {
    icon: <FaShippingFast />,
    title: "Dispatched",
    desc: "Great news! Your order has left our facility and is on its way to you",
  },
  {
    icon: <FaBoxOpen />,
    title: "Delivered",
    desc: "Your order has been successfully delivered to your doorstep.",
  },
];

const OrderStatus = () => {
  return (
    <div className="container order-status-section py-5">
  <div className="text-center mb-5">
    <h2 className="fw-bold fs-1 order">
      Order <span className="status">Status</span>
    </h2>
  </div>

  <div className="order-status-container d-flex align-items-start justify-content-between flex-wrap">
    {steps.map((step, index) => (
      <div key={index} className="order-card text-center flex-fill">
        <div className="order-icon">{step.icon}</div>
        <h5 className="fw-bold mt-2">{step.title}</h5>
        <p className="orders">{step.desc}</p>
        
      </div>
    ))}
  </div>
</div>

  );
};

export default OrderStatus;
