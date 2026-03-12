import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        {/* Particle must be inside the fluid container */}
        <Particle />
        
        <Container className="hero-container">
          <Row className="justify-content-center text-center">
            {/* xs={12} forces full width on mobile so text-align: center works */}
            <Col xs={12} className="hero-text">
              
              <h3 className="hero-greeting">
                Hello there!
              </h3>

              <h1 className="hero-name">
                Aakanksha <span className="highlight">Singh</span>
              </h1>

              <h3 className="hero-greeting">
                Aerospace Engineer
              </h3>

            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;