import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../css/AboutUs.css";

// 🔥 Assets folder से import
import storyImg from "../assets/Image/illustration (2).png";
import missionImg from "../assets/Image/mission.png";
import visionImg from "../assets/Image/Our VISION.webp";
import approachImg from "../assets/Image/Our Approach.jpg";

export default function AboutUs() {
  return (
    <>
      <section className="about-section">
        <Container>
          <Row className="align-items-center">
            {/* Left Content */}
            <Col lg={7} md={7} className="order-2 order-lg-1">
              <div className="d-flex align-items-start gap-3">
                <div className="orange-bar"></div>

                <div>
                  <h2 className="about-title">See Our Story</h2>
                  <p className="about-text mt-3">
                    {" "}
                    We are a team of dreamers, achievers, accomplishers at
                    Bigship Technologies Private Limited. Pre-equipped with a
                    lot of skill set, our team has worked with us along all our
                    failures and successes, making BigShip a coherence of
                    hands-on business experience.{" "}
                  </p>
                </div>
              </div>
            </Col>

            {/* Right Image */}
            <Col lg={5} md={5} className="text-center order-1 order-lg-2">
              <img
                src={storyImg}
                alt="Story"
                className="about-image img-fluid"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* MISSION */}
      <section className="mission-section">
        <Container>
          <Row className="align-items-center justify-content-center">
            <Col lg={6} md={6} className="text-center">
              <img src={missionImg} alt="Mission" className="mission-image" />
            </Col>

            <Col lg={6} md={6} className="mission-content text-center">
              <h2 className="mission-title">OUR MISSION</h2>
              <p className="mission-text">
                {" "}
                To empower businesses with innovative digital solutions that
                drive real growth. We aim to simplify e-commerce, marketing, and
                branding for every client we serve.{" "}
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* VISION */}
      <section className="mission-section">
        <Container>
          <Row className="align-items-center justify-content-center">
            <Col lg={6} md={6} className="mission-content text-center">
              <h2 className="mission-title">OUR VISION</h2>
              <p className="mission-text">
                {" "}
                To be the most trusted partner for brands looking to thrive in
                the digital age. We envision a future where every business—big
                or small—can scale with confidence.{" "}
              </p>
            </Col>

            <Col lg={6} md={6} className="text-center">
              <img src={visionImg} alt="Vision" className="mission-image" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* APPROACH */}
      <section className="mission-section">
        <Container>
          <Row className="align-items-center justify-content-center">
            <Col lg={6} md={6} className="text-center">
              <img src={approachImg} alt="Approach" className="mission-image" />
            </Col>

            <Col lg={6} md={6} className="mission-content text-center">
              <h2 className="mission-title">OUR APPROACH</h2>
              <p className="mission-text">
                {" "}
                At Big Faction, we blend strategy, creativity, and technology to
                deliver results. We start by understanding your brand’s unique
                needs, then craft tailored solutions that work. Our focus is
                always on measurable growth, transparent communication, and
                long-term success.{" "}
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
