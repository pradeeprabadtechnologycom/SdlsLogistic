import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../css/Footer.css";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container className="footer-content text-white">
        <Row className="gy-4 align-items-start">
          {/* Logo + About */}
          <Col lg={4} md={6} sm={12} className="text-md-start text-center">
            <img
              src={logo}
              alt="SDLS Logo"
              className="footer-logo mb-3"
            />
            <p className="footer-about">
              This achievement is backed by the successful completion of
              over 1,000 international logistics and global projects. We
              consistently meet our customers’ requirements and deliver
              every assignment with dedication and enthusiasm.

            </p>

          </Col>



          {/* Quick Links */}
          <Col lg={2} md={6} sm={6} xs={12} className="text-md-start text-center">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="list-unstyled footer-links">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/AboutTeam" className="footer-link">About Us</Link></li>
              <li><Link to="" className="footer-link">Career</Link></li>
              <li><Link to="/ClientPage" className="footer-link">Clients</Link></li>
              <li><Link to="/ContactUs" className="footer-link">Enquiry</Link></li>
            </ul>
          </Col>


          {/* Services */}
          <Col lg={2} md={6} sm={6} xs={12} className="text-md-start text-center">
            <h5 className="fw-bold mb-3">Our Service</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/DomesticCourier" className="footer-link">Domestic Courier</Link></li>
              <li><Link to="/international-courier" className="footer-link">International Courier</Link></li>
              <li><Link to="/DomesticCourier" className="footer-link">Road Transportation</Link></li>
              <li><Link to="/#" className="footer-link">Customs Clearance</Link></li>
              <li><Link to="/#" className="footer-link">Packaging & Storage</Link></li>
            </ul>
          </Col>
          {/* Contact Info */}
          <Col lg={4} md={6} sm={5} className="text-md-start text-center contact-col">

            <h5 className="fw-bold mb-3">Contact Info</h5>
            <p>
              Mahesh ICE Ratangarh Ke Pass<br /> Churu,( Rajasthan )
            </p>
            <p>+91 9024063230</p>
            <p>shreedhanlaxmmi@gmail.com</p>
            <p>info@sdlscargo.com</p>
            <div className="social-icons d-flex justify-content-md-start justify-content-center">
              <a
                href="https://wa.me/9024063230"
                target="_blank"
                className="text-white"
              >
                <i className="bi bi-whatsapp"></i>
              </a>
              <i className="bi bi-instagram"></i>
            </div>
          </Col>
        </Row>
      </Container>
      <Row className="mt-4 py-3 footer-border">
        <Col md={12} lg={12} className="py-2 d-flex justify-content-center text-center">
          <p className="mb-0 small footer-opacity">
            © 2026 SDLS Logistics.(Shree Dhan Laxmi Services) All Rights Reserved
            <br className="d-block d-md-none" />

            <span className="d-none d-md-inline"> | </span>

            Site Design & Develop By
            <a
              href="https://rabadtechnology.com/"
              className="text-decoration-none text-light"
              target="_blank"
              rel="noopener noreferrer"
            >
              {" "}
              Rabad Technology
            </a>
          </p>
        </Col>
      </Row>

    </footer>
  );
};

export default Footer;
