import React, { useState } from "react";
import Slider from "react-slick";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import "../css/Banner.css";

// ✅ Import local images correctly
// import slider2 from "../assets/ss.jpg";
// import slider1 from "../assets/dd.jpg";
import slider3 from "../assets/maintruckslider1.jpg";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const [activeTab, setActiveTab] = useState("trek");
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  // ✅ Image slider array (using imported images)
  const images = [ slider3];

  // 🔹 Slider settings
  // const settings = {
  //   dots: false,
  //   infinite: true,
  //   autoplay: true,
  //   autoplaySpeed: 4000,
  //   speed: 1000,
  //   slidesToShow: 1,
  //   slidesToScroll: 1,
  //   arrows: false,
  //   fade: true,
  // };
  const handleSearch = () => {
    if (!searchValue.trim()) return;

    if (activeTab === "route") {
      // PIN code → pincode page
      navigate("/PincodeService", {
        state: { pincode: searchValue },
      });
    } else {
      // Tracking → tracking page
      navigate("/tracking", {
        state: { trackingNo: searchValue },
      });
    }
  };

  return (
    <section className="trek-banner d-flex align-items-center position-relative">
      {/* 🔹 Background Slider */}
      <div className="banner-slider">
        {/* <Slider {...settings}> */}
          {images.map((img, index) => (
            <div key={index}>
              <div
                className="slider-image"
                style={{
                  backgroundImage: `url(${img})`,
                }}
              ></div>
            </div>
          ))}
        {/* </Slider> */}
      </div>

      {/* 🔹 Dark Overlay */}

      {/* 🔹 Foreground Content */}
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={10}>
            {/* <div className="mb-3 small-tagline semibold">
             Logistics That Move Your Journey Forward 
            </div>
            <h1 className="fw-bold hero-title">
              <span className="logistick  ">
                 Unbeatable Tracking  </span>{" "}
              <span className="text-white">& Transport Services</span>
            </h1>
            <h2 className="fw-semibold support">
              Support That Never Slows You Down
            </h2> */}

            {/* Toggle Buttons */}
            <div className="d-flex justify-content-center gap-2 mt-4">
              <Button
                variant={activeTab === "trek"}
                style={{
                  backgroundColor:
                    activeTab === "trek" ? "black" : "#023A69",
                  borderColor: activeTab === "trek" ? "black" : "#023A69",
                  color: activeTab === "trek" ? "#fff" : "#fff",
                }}
                className="rounded-pill px-4 "
                onClick={() => setActiveTab("trek")}
              >
                Tracking
              </Button>
              <Button
                variant={
                  activeTab === "route"
                }
                style={{
                  backgroundColor:
                    activeTab === "route" ? "black" : "#023A69",
                  borderColor: activeTab === "route" ? "black" : "#023A69",
                  color: activeTab === "route" ? "#fff" : "#fff",


                }}
                className="rounded-pill px-4"
                onClick={() => setActiveTab("route")}
              >
                Pin code
              </Button>
            </div>

            {/* Search Bar */}
            <div className="search-bar d-flex align-items-center justify-content-between mx-auto mt-4">
              <Form.Control
                type="text"
                placeholder={
                  activeTab === "trek"
                    ? "Enter Tracking Number"
                    : "Enter Pin code"
                }
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="border-0 shadow-none flex-grow-1"
              />

              <Button
                className="search d-flex align-items-center justify-content-center"
                onClick={handleSearch}
              >

                <FaSearch />
              </Button>

            </div>

            <p className="mt-3">
              Search your next trek or route for logistics planning and support.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Banner;
