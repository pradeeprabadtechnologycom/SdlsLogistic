import { React } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import "../css/DomesticCourier.css";
import delivery from "../assets/delivery.png";
import tracking from "../assets/tracking-app.png";
import packed from "../assets/packed.png";
import warranty from "../assets/warranty.png";

import secureImg from "../assets/warranty.png";
import rupee from "../assets/rupee.png";
import insurance from "../assets/insurance.png";
import help from "../assets/help.png"

const DomesticCourier = () => {
    const navigate = useNavigate();
    const services = [
        {
            img: secureImg,
            title: "Secure Delivery",
            desc: "We try best services from our side for the delivery so that product can be delivered securely and timely.",
        },
        {
            img: rupee,
            title: "Payment Mode",
            desc: "We offer multiple payment options: Prepaid, COD, ToPay, and Franchise ToPay.",
        },



        {
            img: insurance,
            title: "Insurance Cover",
            desc: "Ship worry-free — we offer maximum insurance coverage for lost or damaged items.",
        },

        {
            img: help,
            title: "Best Support",
            desc: "Our support team is available 24/7 to assist you with shipping and technical needs.",
        },
    ];
    return (
        <div className="domestic-page">

            {/* 🔵 HERO SECTION */}
            <div className="domestic-hero d-flex align-items-center">
                <div className="container text-white">
                    <h1 className="fw-bold text-black">Domestic Courier Services</h1>
                    <p className="mt-3 w-75">
                        Fast, secure, and reliable courier delivery services across India.
                        From documents to heavy parcels — SDLS Logistic ensures on-time delivery with real-time tracking.
                    </p>
                    <button
                        className="dark-btn"
                        onClick={() => navigate("/contactUs")}
                    >
                        Connect With Expert
                    </button>


                </div>
            </div>

            {/* 🔵 WHY CHOOSE US */}
            <Container className="choose-section text-white my-5">
                <h2 className="text-center fw-bold choose-heading">
                    Why Choose <span className="Speed"> SDLS Logistic</span>
                </h2>

                {/* <div className="truck-wrapper">
                    <img src={truckImg} alt="Truck Animation" className="moving-truck" />
                  </div> */}

                <Row className="gy-4 mt-4">
                    {services.map((item, index) => (
                        <Col md={3} sm={6} xs={12} key={index} className="text-center">
                            <div className="Domestic">
                                <div className="Domestic-icon mb-3">    <img src={item.img} alt={item.title} className="icon-img" />
                                </div>
                                <h5 className="fw-bold Domestic-title">{item.title}</h5>
                                <p className="mb-0 Domestic-desc">{item.desc}</p>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* 🔵 HOW IT WORKS */}
            <div className="process-section py-3">
                <Container>
                 
                    <h2 className="text-center fw-bold choose-heading">
                   How It <span className="Speed"> Works</span>
                </h2>
                    <Row className="g-4 text-center h-100 ">
                        {[
                            {
                                no: "01",
                                title: "Book a Pickup",
                                img: delivery
                            },
                            {
                                no: "02",
                                title: "We Collect Your Parcel",
                                img: packed
                            },
                            {
                                no: "03",
                                title: "In-Transit Tracking",
                                img: tracking
                            },
                            {
                                no: "04",
                                title: "Safe Delivery",
                                img: warranty
                            }
                        ]
                            .map((step, index) => (
                                <Col lg={3} md={6} key={index}>
                                    <div className="process-card p-4">
                                        <img src={step.img} alt={step.title} className="process-img mb-3" />
                                        <h3 className="step-no">{step.no}</h3>
                                        <h5 className="fw-bold step">{step.title}</h5>
                                    </div>
                                </Col>
                            ))}
                    </Row>
                </Container>
            </div>



        </div>
    );
};

export default DomesticCourier;
