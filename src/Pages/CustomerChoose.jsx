import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaBox,
  FaRupeeSign,
  FaTags,
  FaFileInvoice,
  FaMoneyBillWave,
  FaShieldAlt,
  FaCogs,
  FaHeadset,
} from "react-icons/fa";
import "../css/CustomerChoose.css";

const CustomerChoose = () => {
  const services = [
    {
      icon: <FaBox />,
      title: "Secure Delivery",
      desc: "We try best services from our side for the delivery so that product can be delivered securely and timely.",
    },
    {
      icon: <FaRupeeSign />,
      title: "Payment Mode",
      desc: "We offer multiple payment options: Prepaid, COD, ToPay, and Franchise ToPay.",
    },
    {
      icon: <FaTags />,
      title: "Smart Label",
      desc: "Generate professional labels with your brand name for multiple shipments.",
    },
    {
      icon: <FaFileInvoice />,
      title: "Billing Accounts",
      desc: "View each transaction's cost details anytime for full transparency.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Early COD Remittance",
      desc: "We provide weekly COD remittance to improve your cash flow.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Insurance Cover",
      desc: "Ship worry-free — we offer maximum insurance coverage for lost or damaged items.",
    },
    {
      icon: <FaCogs />,
      title: "API Integration",
      desc: "Easily process and track multiple shipments through our unified API.",
    },
    {
      icon: <FaHeadset />,
      title: "Best Support",
      desc: "Our support team is available 24/7 to assist you with shipping and technical needs.",
    },
  ];

  return (
    <Container className="choose-section text-white">
      <h2 className="text-center fw-bold choose-heading">
        Why Choose <span className="Speed">SDLS Logistic</span>
      </h2>

   

      <Row className="gy-4 mt-4">
        {services.map((item, index) => (
          <Col md={3} sm={6} xs={12} key={index} className="text-center">
            <div className="choose-card">
              <div className="choose-icon mb-3">{item.icon}</div>
              <h5 className="fw-bold choose-title">{item.title}</h5>
              <p className="mb-0 choose-desc">{item.desc}</p>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default CustomerChoose;
