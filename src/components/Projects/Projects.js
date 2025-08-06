import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import Notification from "../../Assets/Projects/Notification.jpg";

import Restro from "../../Assets/Projects/Restro.jpeg";
import ELearning from "../../Assets/Projects/ELearning.png";

import IDCCANCER from "../../Assets/Projects/IDCBREAST.jpg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={ELearning}
              isBlog={false}
              title="E-Learning"
              description="An online learning platform built with HTML, CSS, and JavaScript to help students prepare for PLACEMENTS, GATE, JEE, NEET, and CAT. Includes previous year question papers and subject-wise video lectures for comprehensive preparation."
              ghLink="https://07codeninja.github.io/Study-website/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={IDCCANCER}
              isBlog={false}
              title="IDC-BREAST-CANCER"
              description="Built a deep learning-based classification system using EfficientNet and transfer learning to detect IDC cancer from histopathology images. Includes preprocessing techniques like patching, normalization, and augmentation to boost accuracy. Integrated Grad-CAM for visual explainability of model predictions in a clinical setting. Supports automated training, evaluation, and performance visualization."
              ghLink="https://github.com/07codeninja/IDC-CANCER"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Restro}
              isBlog={false}
              title="Restro Management Backend"
              description="Online code and markdown editor build with react.js. Online Editor which supports html, css, and js code with instant view of website. Online markdown editor for building README file which supports GFM, Custom Html tags with toolbar and instant preview.Both the editor supports auto save of work using Local Storage"
              ghLink="https://github.com/07codeninja/Restro1"   
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Notification}
              isBlog={false}
              title="JAVA Notification"
              description="Developed an SMS notification system using Java and Spring Boot with APIs to send messages and manage blacklisted numbers. Used Kafka for async processing, Redis for caching, and integrated with a third-party SMS API. Includes logging with Log4j and tracing with Sleuth."
              ghLink="https://github.com/07codeninja/Java-Notification"
            />
          </Col>

        

          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
