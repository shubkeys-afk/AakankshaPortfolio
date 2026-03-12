import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Aakanksha Singh</span> from{" "}
            <span className="purple">Muzaffarnagar, India</span>.
            <br />
            I am currently a{" "}
            <span className="purple">
              Master’s student in Aerospace Engineering
            </span>{" "}
            at{" "}
            <span className="purple">
              University of Illinois Urbana-Champaign, USA
            </span>.
            <br />
            <br />
            To know more about my academic background, experience, and projects,
            please refer to my LinkedIn profile.
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Exploring Aerospace Technologies ✈️
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing and Reading Technical Content 📚
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Always curious to explore technology and innovation."
          </p>

          <footer className="blockquote-footer">
            <a
              href="https://www.linkedin.com/in/aakanksha1801/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn Profile
            </a>
          </footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
