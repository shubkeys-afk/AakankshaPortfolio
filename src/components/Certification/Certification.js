import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../Projects/ProjectCards";
import Particle from "../Particle";

import cert1 from "../../Assets/Certifications/cert1.png";
import cert2 from "../../Assets/Certifications/cert2.png";
import cert3 from "../../Assets/Certifications/cert3.png";
import cert4 from "../../Assets/Certifications/cert4.png";
import cert5 from "../../Assets/Certifications/cert5.png";
import cert6 from "../../Assets/Certifications/cert6.png";
import cert7 from "../../Assets/Certifications/cert7.png";
import cert8 from "../../Assets/Certifications/cert8.png";
import cert9 from "../../Assets/Certifications/cert9.png";
import cert10 from "../../Assets/Certifications/cert10.png";
import cert11 from "../../Assets/Certifications/cert11.png";
import cert12 from "../../Assets/Certifications/cert12.png";
import cert13 from "../../Assets/Certifications/cert13.png";
import cert14 from "../../Assets/Certifications/cert14.png";
import cert15 from "../../Assets/Certifications/cert15.png";
import cert16 from "../../Assets/Certifications/cert16.png";

function Certification() {
  return (
    <Container fluid className="project-section">
      <Particle />

      <Container>
        <h1 strong style={{ color: "white", fontSize: "1.7rem" }} >
          My <strong style={{ color: "#c770f0", fontSize: "1.7rem" }}>Certifications</strong>
        </h1>

        <p style={{ color: "white" }}>
          Some professional certifications I have completed.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert16}
              isBlog={false}
              title="Space Applications Centre, ISRO, Ahmedabad"
              description="1️⃣ On-orbit Servicing Vehicle Project Studied the feasibility of an on-orbit servicing vehicle operating from the upcoming Bhartiya Antariksha Station (BAS) to service ISRO satellites, focusing on mission design, propellant selection, orbital mechanics, and economic viability.
2️⃣ 6-DOF Space Simulator Project Designed and analyzed a 6-DOF space simulator for robotic arm testing, including CAD modeling, MATLAB/Simulink control systems, and CFD/structural analysis of air-bearing components."
                ghLink="https://www.linkedin.com/in/aakanksha1801/"
                readMoreLink="https://drive.google.com/file/d/1DZcRNcqNCy8jmmzD2u-jQ2Tl32iPn17z/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert8}
              isBlog={false}
              title="Internship at Hindustan Aeronautics Limited (HAL)"
              description="Worked on the structural assembly and wing analysis of the Dornier Do-228, using Siemens NX and ANSYS CFX to model and evaluate aerodynamic performance under multiple flight conditions. Conducted 108 CFD simulations analyzing the aerodynamic impact of a GunPod installation, observing increased drag, reduced lift, earlier stall, and significant side-force changes due to asymmetric wing loading."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
              readMoreLink="https://drive.google.com/file/d/1UdjcGJxZnQJvXAG_Bj0ssxEogfNe43_5/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert4}
              isBlog={false}
              title="CFD Internship at MARS Exploration"
              description="Completed a 3-month online internship focused on CFD simulations, including flow analysis around a cylinder and airfoil simulations using ANSYS Workbench and Fluent. Gained practical experience in computational modeling and aerodynamic analysis under the mentorship of Mr. Nikhil Singh."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert3}
              isBlog={false}
              title="Internship at OrbitX India Aerospace"
              description="Received for working on the Atal Yaan Reusable Launch Vehicle (RLV) project. Reusable Launch Vehicle (RLV) design and research."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert5}
              isBlog={false}
              title="Internship at Autosky Aerospace PVT LTD"
              description="Granted for simulating pursuit-evasion strategies between space agents. GMAT (General Mission Analysis Tool) for space agent simulations."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert6}
              isBlog={false}
              title="Mechanical Design Internship at WA Motors"
              description="Contributed to the design and prototyping of HelmX, a smart aerodynamic helmet integrating a carbon fiber shell with an inflatable Kevlar layer for enhanced impact protection. The project combined advanced safety systems, GPS integration, and innovative retention design, focusing on improved rider safety, durability, and next-generation product design."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert7}
              isBlog={false}
              title="WA Motors (Team Performance)"
              description="Received for remarkable performance in idea generation, simulation, and analysis during the product design internship. Simulation, analysis, and concept design."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert2}
              isBlog={false}
              title="Space Technology and Aeronautical Rocketry (STAR)"
              description="This was obtained for contributing to the design and development of a 1U CubeSat structure and its antenna deployment mechanism. Mechanical design, fabrication, and CubeSat structural development."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert9}
              isBlog={false}
              title="Udemy: Interplanetary Spacecraft and Satellite Engineering"
              description="Earned for completing a course on satellite and interplanetary spacecraft engineering. Satellite and interplanetary spacecraft engineering principles."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert10}
              isBlog={false}
              title="Udemy: Rocket Science and Engineering"
              description="Obtained after finishing a comprehensive instructional course on rocket science. Rocket science and aerospace engineering fundamentals."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert11}
              isBlog={false}
              title="MathWorks: MATLAB for Engineers"
              description="Received for completing a course on MATLAB programming and engineering applications. MATLAB programming and engineering problem-solving skills."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert12}
              isBlog={false}
              title="MathWorks: Simulink for Engineers"
              description="Received for completing a course on Simulink modeling and engineering applications. Simulink modeling and engineering problem-solving skills."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert13}
              isBlog={false}
              title="NPTEL: Computational Fluid Dynamics"
              description="Received for completing a course on computational fluid dynamics. Computational fluid dynamics principles and applications."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert14}
              isBlog={false}
              title="Wind Energy"
              description="Coursera certification focused on wind energy systems, turbine design, and renewable energy engineering."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert15}
              isBlog={false}
              title="Python Programming"
              description="Coursera certification focused on Python programming for engineers and scientists."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cert1}
              isBlog={false}
              title="Omspace Rocket and Exploration Pvt. Ltd. Internship"
              description="It was awarded for completing an internship focused on space launch vehicles for small satellites. Space launch vehicle technology and small satellite systems."
              ghLink="https://www.linkedin.com/in/aakanksha1801/"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Certification;