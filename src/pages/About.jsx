import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const About = () => {
    return (
        <section className="about-section py-5">
            <Container className="pt-5 mt-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title text-center mb-5">About Me</h2>
                </motion.div>

                <Row className="mb-5">
                    <Col lg={12}>
                        <div className="glass-card mb-4 p-4">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h3 className="m-0 text-primary">Resume</h3>
                                <div className="d-flex gap-2">
                                    <a href={portfolioData.contact.resume} target="_blank" rel="noopener noreferrer" className="btn btn-outline rounded-pill px-3 py-1">Preview CV</a>
                                    <a href={portfolioData.contact.resume} download className="btn btn-primary rounded-pill px-3 py-1">Download CV</a>
                                </div>
                            </div>
                            <p className="lead">{portfolioData.summary}</p>
                            <div className="d-flex flex-wrap gap-4 mt-4">
                                <div>
                                    <h4 className="h5 text-dim">Education</h4>
                                    <p className="mb-0">{portfolioData.education.degree}</p>
                                    <p className="text-dim">{portfolioData.education.institution} | CGPA: {portfolioData.education.cgpa}</p>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>

                <Row>
                    <Col lg={6}>
                        <h3 className="mb-4">Experience</h3>
                        <div className="timeline">
                            {portfolioData.experience.map((exp, idx) => (
                                <motion.div
                                    key={idx}
                                    className="timeline-item mb-4 ps-4 border-start border-primary"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                >
                                    <h4 className="h5 text-primary mb-1">{exp.role}</h4>
                                    <p className="fw-bold mb-1">{exp.company}</p>
                                    <p className="text-dim mb-3">{exp.duration} | {exp.location}</p>
                                    <ul>
                                        {exp.highlights.map((item, id) => (
                                            <li key={id} className="text-dim mb-1">{item}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </Col>
                    <Col lg={6}>
                        <h3 className="mb-4">Technical Skills</h3>
                        <div className="skills-grid d-flex flex-wrap gap-2">
                            {portfolioData.skills.map((skill, idx) => (
                                <motion.span
                                    key={idx}
                                    className="badge glass-card px-3 py-2 text-primary border border-primary-o-10"
                                    whileHover={{ scale: 1.1 }}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                                >
                                    {skill.name}
                                </motion.span>
                            ))}
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default About;
