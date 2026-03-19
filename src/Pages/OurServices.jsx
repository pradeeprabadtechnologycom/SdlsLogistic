// import React from "react";
// import { Container, Row, Col } from "react-bootstrap";
// import { FaBox, FaRupeeSign, FaTags, FaFileInvoice, FaMoneyBillWave, FaShieldAlt, FaCogs, FaHeadset } from "react-icons/fa";
// import "../css/OurServices.css";

// const OurServices = () => {
//   const services = [
//     {
//       icon: <FaBox />,
//       title: "Secure Delivery",
//       desc: "We try best services from our side for the delivery so that product can be delivered securely and timely.",
//     },
//     {
//       icon: <FaRupeeSign />,
//       title: "Payment Mode",
//       desc: "We offer to our customers multiple modes of payment: Prepaid, COD, ToPay, and Franchise ToPay.",
//     },
//     {
//       icon: <FaTags />,
//       title: "Smart Label",
//       desc: "You can generate your shipping labels for multiple shipments with your brand name in a professional format.",
//     },
//     {
//       icon: <FaFileInvoice />,
//       title: "Billing Accounts",
//       desc: "Check each transaction cost details anytime easily to get a clear idea of each shipment cost.",
//     },
//     {
//       icon: <FaMoneyBillWave />,
//       title: "Early COD Remittance",
//       desc: "We transfer weekly COD remittance to improve your business cash flow efficiently.",
//     },
//     {
//       icon: <FaShieldAlt />,
//       title: "Insurance Cover",
//       desc: "Ship stress-free — we provide maximum insurance coverage for lost & damaged shipments.",
//     },
//     {
//       icon: <FaCogs />,
//       title: "API Integration",
//       desc: "Our API allows you to process single or bulk shipments and track all in one place.",
//     },
//     {
//       icon: <FaHeadset />,
//       title: "Best Support",
//       desc: "We are committed to providing the best customer care for all shipping and technical needs.",
//     },
//   ];

//   return (
//     <section className="our-services-section text-white">
//       <Container>
//         <Row className="gy-5">
//           {services.map((item, index) => (
//             <Col md={3} sm={6} xs={12} key={index} className="text-center service-card">
//               <div className="service-icon mb-3">{item.icon}</div>
//               <h5 className="fw-bold">{item.title}</h5>
//               <p className="mb-0">{item.desc}</p>
//             </Col>
//           ))}
//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default OurServices;
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaMountain,
  FaPlane,
  FaTruck,
  FaBoxOpen
} from "react-icons/fa";
import "../css/OurServices.css";

// Replace these imports with your local assets if needed
import vehicleImg from "../assets/truck_green.png"; // left big image (truck/jeep/porter)
import dottedMap from "../assets/Transparent-background-with-dots.png"; // background dotted map

const services = [
  {
    icon: <FaMountain size={28} />,
    title: "Mountain Expedition Support",
    desc:
      "Comprehensive planning, experienced guides, and continuous route support to ensure safety throughout high-altitude expeditions.",
  },
  {
    icon: <FaPlane size={28} />,
    title: "Emergency Air Support",
    desc:
      "Professionally managed helicopter and air-rescue coordination ensuring swift response during high-priority emergencies.",
  },
  {
    icon: <FaTruck size={28} />,
    title: "Cargo & Equipment Transport",
    desc:
      "Safe movement of machinery, goods, and supplies supported by dedicated vehicles, drivers, and route management.",
  },
  {
    icon: <FaBoxOpen size={28} />,
    title: "Logistics Storage & Transport",
    desc:
      "Organized logistics solutions for cargo, parcels, and freight with real-time tracking and on-demand delivery support.",
  },
];

const OurServices = () => {
  return (
    <section className="our-services-section">
      {/* background dotted map (kept via CSS) */}
      <div
        className="dotted-map"
        style={{ backgroundImage: `url(${dottedMap})` }}
        aria-hidden="true"
      />

      <div className="container py-5 ">
        <Row className="align-items-center justify-content-center gx-5">
          {/* Left area: large title + vehicle image */}
          <Col lg={5} className="position-relative left-area pe-lg-5">
            <div className="eyebrow">OUR SERVICES</div>
            <h2 className="display-6 fw-bold lh-base mb-3 what">
              WHAT WE CAN DO FOR <span className="text-green">YOU</span>
            </h2>

            <p className=" text mb-4 ">
              Complete trekking logistics — from expedition planning and gear transport to emergency air rescue and basecamp management.
            </p>

            {/* Large image that overlaps into the cards area */}
            <div className="vehicle-wrap">
              <img src={vehicleImg} alt="vehicle" className="vehicle-img" />
            </div>
          </Col>

          {/* Right area: grid of service cards */}
          <Col lg={6}>
            <Row className="g-4">
              {services.map((s, i) => (
                <Col md={12} key={i}>
                  <Card className="service-card h-100 border-0 shadow-sm rov">
                    <Card.Body className="d-flex" >
                      <div className="icon-box me-3">{s.icon}</div>
                      <div className="text-white">
                        <Card.Title className="mb-2">{s.title}</Card.Title>
                        <Card.Text className=" small">{s.desc}</Card.Text>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default OurServices;
