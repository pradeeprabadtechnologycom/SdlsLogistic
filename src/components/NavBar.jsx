import React, { useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Offcanvas,
  Button,
  NavDropdown,
  Dropdown,
} from "react-bootstrap";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

import logo from "../assets/Logo.png";

import "../css/Navbar.css";
const NavigationBar = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [, setShowMobileNav] = useState(false);

  const [isLoggedI, isLoggedIn,] = useState(
    !!localStorage.getItem("userToken")
  );
  const handleMobileNavClick = () => {
    setShowMobileNav(false); // close mobile menu
  };

  return (
    <>
      <Navbar expand="lg" className="shadow-sm bgs">
        <Container>
          {/* Logo */}
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <img src={logo} alt="SDLS Logistic Logo" width="150px" className=" " />
          </Navbar.Brand>

          {/* Toggle Button for Offcanvas */}
          <Navbar.Toggle
            aria-controls="offcanvasNavbar"
            onClick={() => setShowOffcanvas(true)}
          />

          {/* Desktop Nav Links */}
          <div className="d-none d-lg-flex align-items-center ms-auto gap-4">
            <Nav className="me-3">
              <Nav.Link as={Link} to="/" className="">
                Home
              </Nav.Link>

              <NavDropdown title="About Us" id="about-dropdown" className="">
                <NavDropdown.Item as={Link} to="/AboutUs">
                  Who We Are
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/AboutTeam">
                  Our Team
                </NavDropdown.Item>
              </NavDropdown>

              <NavDropdown title="Services" id="services-dropdown" className="">
                <NavDropdown.Item as={Link} to="/DomesticCourier">
                  Domestic Courier
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/international-courier">
                  International Courier
                </NavDropdown.Item>
              </NavDropdown>
              <Nav.Link as={Link} to="/tracking" className="">
                Tracking
              </Nav.Link>
              <Nav.Link as={Link} to="/PincodeService" className="">
                Pin Code
              </Nav.Link>
              <Nav.Link as={Link} to="/ClientPage" className="">
                Clients
              </Nav.Link>
              <Nav.Link as={Link} to="/ContactUs" className="">
                Contact Us
              </Nav.Link>
            </Nav>
            <Dropdown align="end">
              <Button
                as={Link}
                to="wwwww"
                variant="outline-danger"
                style={{
                  backgroundColor: "transparent",
                  border: `2px solid black`,
                  color: "black",
                }}
                className="d-flex align-items-center gap-1 signin-btn px-4 rounded-3"
              >
                <FaUser /> {isLoggedI ? 'username ' : "Sign In"}
              </Button>
            </Dropdown>
            <Button
              variant="outline-danger"
              style={{
                backgroundColor: "transparent",
                border: "2px solid black",
                color: "black",
              }}
              className="px-4 rounded-3 enquiry-btn"
              as={Link}
              to="/ContactUs"
            >
              Enquiry Now
            </Button>
          </div>
        </Container>
      </Navbar>

      {/* Mobile Offcanvas Sidebar */}
      <Navbar.Offcanvas
        id="offcanvasNavbar"
        placement="end"
        show={showOffcanvas}
        onHide={() => setShowOffcanvas(false)}
      >
        <Offcanvas.Header closeButton>
          {/* <Offcanvas.Title>
            <img src={logo} alt="SDLS Logistic Logo" height="40" />
          </Offcanvas.Title> */}

          <Link
            to="https://cp.SDLS Logistic.com/"
            className="d-flex align-items-center justify-content-between w-100 px-2 py-2 text-decoration-none"
            style={{ cursor: "pointer" }}
          >
            {/* Left side: Icon + Text */}
            <div className="d-flex align-items-center gap-3">
              <div
                className="rounded-circle border d-flex align-items-center justify-content-center"
                style={{
                  width: "45px",
                  height: "45px",
                  backgroundColor: "#fff",
                }}
              >
                <FaUser size={25} color="#666" />
              </div>

              <div className="d-flex flex-column">
                {isLoggedIn ? (
                  <>
                    <span className="fw-bold text-dark">Hi, there!</span>
                    <small className="text-muted">Login / Sign Up</small>
                  </>
                ) : (
                  <>
                    <span className="fw-bold text-dark">Hi, there!</span>
                    <small className="text-muted">View Profile</small>
                  </>
                )}
              </div>
            </div>
          </Link>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <Nav className="flex-column">

            <Nav.Link
              as={Link}
              to="/"
              onClick={() => setShowOffcanvas(false)}
              className="text-danger fw-semibold py-2"
            >
              Home
            </Nav.Link>

            {/* ABOUT DROPDOWN */}
            <NavDropdown
              title="About Us"
              id="about-dropdown-mobile"
              className="w-100 mobile-dd"
              drop="down"
            >
              <NavDropdown.Item
                as={Link}
                to="/AboutUs"
                onClick={() => setShowOffcanvas(false)}
                className="py-2"
              >
                Who We Are
              </NavDropdown.Item>

              <NavDropdown.Item
                as={Link}
                to="/AboutTeam"
                onClick={() => setShowOffcanvas(false)}
                className="py-2"
              >
                Our Team
              </NavDropdown.Item>
            </NavDropdown>

            {/* SERVICES DROPDOWN */}
            <NavDropdown
              title="Services"
              id="services-dropdown-mobile"
              className="w-100 mobile-dd"
              drop="down"
            >
              <NavDropdown.Item
                as={Link}
                to="/DomesticCourier"
                onClick={() => setShowOffcanvas(false)}
                className="py-2"
              >
                Domestic Courier
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to="/international-courier"
                onClick={() => setShowOffcanvas(false)}
                className="py-2">
                International Courier
              </NavDropdown.Item>

            </NavDropdown>

            <Nav.Link as={Link} to="/tracking" onClick={() => setShowOffcanvas(false)} className="py-2">
              Tracking
            </Nav.Link>

            <Nav.Link as={Link} to="/PincodeService" onClick={() => setShowOffcanvas(false)} className="py-2">
              Pin Code
            </Nav.Link>

            <Nav.Link as={Link} to="/ClientPage" onClick={() => setShowOffcanvas(false)} className="py-2">
              Clients
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/ContactUs"
              onClick={() => setShowOffcanvas(false)}
              className="text-danger fw-semibold py-2"
            >
              Contact Us
            </Nav.Link>

            <Button
              variant="outline-danger"
              style={{
                backgroundColor: "transparent",
                border: "2px solid black",
                color: "black",
              }}
              className="px-4 rounded-3 enquiry-btn"
              as={Link}
              to="/ContactUs"
            >
              Enquiry Now
            </Button>


          </Nav>
        </Offcanvas.Body>
      </Navbar.Offcanvas>
    </>
  );
};

export default NavigationBar;
