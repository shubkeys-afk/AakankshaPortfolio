import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Aboutcard from "./AboutCard";
import profileImg from "../../Assets/aakankshaPhoto.jpeg";

function About() {
  return (
    <Container fluid className="about-section">
      <Container>
        <Row style={{ alignItems: "center", justifyContent: "center" }}>

          {/* LEFT SIDE TEXT */}
          <Col md={8}>
            <h1 className="about-title">
              About <span className="highlight">Me</span>
            </h1>

            <Aboutcard />
          </Col>

          {/* RIGHT SIDE IMAGE */}
          <Col md={4} className="about-img">
            <img
              src={profileImg}
              alt="profile"
              className="img-fluid profile-img"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default About;