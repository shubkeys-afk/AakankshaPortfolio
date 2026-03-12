import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import suicide from "../../Assets/Projects/suicide.png";
import bitsOfCode from "../../Assets/Projects/blog.png";
import paper from "../../Assets/Projects/paper1.png";
import paper2 from "../../Assets/Projects/paper2.png";
import cert8 from "../../Assets/Certifications/cert8.png";
import paper3 from "../../Assets/Projects/paper3.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are my recent research papers I've worked on.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={paper}
              isBlog={false}
              title="Toroidal Mobile Habitat for Martian Exploration"
              description="This paper details the design of a mobile toroidal-shaped home utilizing inflatable systems to provide a lightweight and rapidly deployable living space for four astronauts on Mars. The research focuses on integrating vital life-support systems with a puncture-resistant, radiation-shielded structure that can traverse the Martian terrain for long-duration scientific missions."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
              readMoreLink="https://drive.google.com/file/d/1r3Y9aCp1H-bMJRD70uHeWXbQjdsdL-Qc/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={paper2}
              isBlog={false}
              title="On-Orbit Servicing Missions and 6-DOF Space Simulator Development - ISRO"
              description="This research paper evaluates the feasibility of an on-orbit satellite servicer for the Bhartiya Antariksha Station using GMAT simulations to optimize fuel and mission costs. Additionally, it details the design and CFD analysis of a 6-DOF dynamic simulator using air bearings to provide a ground-based platform for testing robotic arm performance in simulated microgravity."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
              readMoreLink="https://drive.google.com/file/d/1DZcRNcqNCy8jmmzD2u-jQ2Tl32iPn17z/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert8}
              isBlog={false}
              title="Hindustan Aeronautics Limited (HAL)"
              description="Worked on the structural assembly and wing analysis of the Dornier Do-228, using Siemens NX and ANSYS CFX to model and evaluate aerodynamic performance under multiple flight conditions. Conducted 108 CFD simulations analyzing the aerodynamic impact of a GunPod installation, observing increased drag, reduced lift, earlier stall, and significant side-force changes due to asymmetric wing loading."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
              readMoreLink="https://drive.google.com/file/d/1UdjcGJxZnQJvXAG_Bj0ssxEogfNe43_5/view?usp=sharing"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={paper3}
              isBlog={false}
              title="CubeSat IOTA SQUARE: Forest Fire Detection and Mitigation"
              description="This report details the design and fabrication of a compact 1U CubeSat IOTA SQUARE developed by students to make the space exploration more accessible. The mission focuses on environmental preservation by utilizing heat-sensing technology to detect forest fire risks and rising temperatures, providing a proactive tool to combat global warming and ozone depletion."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
              readMoreLink="https://drive.google.com/file/d/1DeVjPOM72blVAsInBN4jypr11PBXwSPU/view?usp=sharing"              
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
