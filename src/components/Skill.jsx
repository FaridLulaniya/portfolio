import { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiFirebase, SiMongodb } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 size={50} color="#E44D26" /> },
  { name: "CSS", icon: <FaCss3Alt size={50} color="#1572B6" /> },
  { name: "JavaScript", icon: <FaJs size={50} color="#F7DF1E" /> },
  { name: "React JS", icon: <FaReact size={50} color="#61DBFB" /> },
  { name: "Node JS", icon: <FaNodeJs size={50} color="#68A063" /> },
  { name: "MongoDB", icon: <SiMongodb size={50} color="#4DB33D" /> },
];

const Skill = () => {
  return (
    <section
      id="skills"
      className="py-5"
      style={{ background: "#f8f9fa", color: "white" }}
    >
      <Container>
        <div className="text-center mb-7">
          <h2 className="fw-bold" style={{ color: "#333" }}>
            My Skills
          </h2>
          <div className="title-divider"></div>
          <p className="text-muted">
            I work with modern technologies and tools to build scalable and
            creative solutions.
          </p>
        </div>

        <Row className="justify-content-center">
          {skills.map((skill, index) => (
            <Col key={index} xs={6} sm={4} md={3} lg={2} className="mb-4">
              <Card
                className="text-center p-3 h-100"
                style={{
                  background: "#f7f7f7ff",
                  border: "none",
                  borderRadius: "12px",
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.4)",
                }}
              >
                <div className="mb-3">{skill.icon}</div>
                <h6 className="mt-2">{skill.name}</h6>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};



export default Skill;