import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/aakankshaPhoto.jpeg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center">

          {/* LEFT TEXT */}
          <Col md={8} className="home-about-description">

            <h1 className="about-heading">
              LET ME <span className="space-blue">INTRODUCE</span> MYSELF
            </h1>

            <p className="home-about-body">

              I am currently pursuing a <b className="space-blue">Master’s degree in Aerospace Engineering </b> 
              at the <b className="space-blue">University of Illinois Urbana–Champaign</b>. 
              My academic interests focus on <b className="space-blue">aerospace structures</b> and 
              <b className="space-blue"> space systems engineering</b>.

              <br /><br />

              I have experience with <b className="space-blue">engineering simulation, CAD, and numerical tools</b>, 
              including Python, MATLAB, ANSYS, STAR-CCM+, Siemens NX, Fusion 360, GMAT, and OpenRocket.

              <br /><br />

              My core strengths include <b className="space-blue">engineering problem solving, systems thinking, 
              research project management, and mechanical design principles</b>.

            </p>

          </Col>

          {/* RIGHT IMAGE */}
          <Col md={4} className="myAvtar">
            <Tilt>
              <img
                src={myImg}
                className="img-fluid profile-image"
                alt="Aakanksha"
              />
            </Tilt>
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Home2;