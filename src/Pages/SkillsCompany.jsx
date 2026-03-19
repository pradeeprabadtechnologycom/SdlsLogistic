import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import forkliftImg from "../assets/forklift.png"; // replace with your image path
import "../css/SkillsCompany.css";

const counters = [
  { value: 1273, label: "DELIVERED PACKAGES", text: "Praesent eu rhoncus nibh. Quisque tincidunt nisi in venenatis commodo, neque quam pharetra dolor, nec lacinia urna quam." },
  { value: 473793, label: "KM PER YEAR", text: "Pellentesque sollicitudin molestie libero at commodo. Nunc cursus ligula magna, ut imperdiet turpis pellentesque sit amet." },
  { value: 3279, label: "TONS OF GOODS", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ante arcu, laoreet id libero vel." },
  { value: 513, label: "SATISFIED CLIENTS", text: "Quisque tincidunt nisi in venenatis commodo. Integer euismod libero ac placerat lacinia." },
];

const SkillsCompany = () => {
  const [counts, setCounts] = useState(counters.map(() => 0));

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const interval = 50;

    counters.forEach((counter, i) => {
      let start = 0;
      const increment = counter.value / (duration / interval);

      const timer = setInterval(() => {
        start += increment;
        if (start >= counter.value) {
          clearInterval(timer);
          start = counter.value;
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[i] = Math.floor(start);
          return updated;
        });
      }, interval);
    });
  }, []);

  return (
    <section className="skills-section py-3">
      <Container>
        <Row className="align-items-center">
          <Col md={7}>
            <h6 className="text-uppercase fw-bold  ">Our Core Values</h6>
            <h2 className="fw-bold mb-3">Our Skills and Expertise</h2>
            <p className="lead ">
              “The core values are the guiding principles that dictate behavior
              and action. There are many different types of core values and
              examples of core values depending upon the context.”
            </p>
          </Col>

          <Col md={5} className="text-center">
            <img
              src={forkliftImg}
              alt="Expertise"
              className="img-fluid skill-image"
            />
          </Col>
        </Row>

        <Row className="text-center">
          {counters.map((item, index) => (
            <Col md={3} sm={6} xs={12} key={index}>
              <h2 className="counter  fw-bold">{counts[index].toLocaleString()}</h2>
              <h6 className="fw-bold mb-2">{item.label}</h6>
              <p className="small">{item.text}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default SkillsCompany;
