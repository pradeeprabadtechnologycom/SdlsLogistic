import React from "react";
import "../css/AboutTeam.css";
import { Container, Row, Col } from "react-bootstrap";

const AboutTeam = () => {
  return (
    <>
      {" "}
      <section className="management-section d-flex justify-content-center align-items-center px-4 py-5">


        
        <Container>
          <div className="content text-center text-white">
            <h1 className=" fw-bold text-black">MANAGEMENT TEAM</h1>
            <p className="">
              Meet the SDLS Logistic Logistics executive leadership team.
            </p>
          </div>
        </Container>
      </section>
      <section className="team-section py-5">
        <Container>
          {/* Heading */}
          <h2 className="text-center team-title">MEET THE TEAM</h2>

          {/* Subtitle */}
          <p className="team-subtitle text-center mx-auto">
            Behind every successful project is a passionate team that makes it
            happen. At Big Faction, our experts bring together creativity,
            strategy, and execution to drive real results. We’re thinkers,
            doers, problem-solvers—and we’re here to grow with you.
          </p>

          {/* Team Members */}
          <Row className="text-center mt-4 justify-content-center">
            <Col md={4} className="team-card">
              <h4 className="team-name">***</h4>
              <p className="team-role">Founder</p>
            </Col>

            <Col md={4} className="team-card">
              <h4 className="team-name">**</h4>
              <p className="team-role">Co-Founder</p>
            </Col>

            <Col md={4} className="team-card">
              <h4 className="team-name">***</h4>
              <p className="team-role">Director</p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AboutTeam;
