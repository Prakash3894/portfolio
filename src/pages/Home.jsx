import React from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

const Home = () => {
    return (
        <section className="hero-section d-flex align-items-center">
            <Container>
                <Row className="align-items-center min-vh-100">
                    <Col lg={7}>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="display-3 fw-bold mb-3">
                                Hi, I'm <span className="text-primary">{portfolioData.name.split(' ')[0]}</span>
                            </h1>
                            <h2 className="display-6 text-dim mb-4">{portfolioData.role}</h2>
                            <p className="lead mb-5 text-dim">
                                {portfolioData.summary}
                            </p>
                            <div className="cta-buttons d-flex gap-3">
                                <Button as={Link} to="/projects" className="btn-primary rounded-pill px-4 py-2">View My Work</Button>
                                <Button as={Link} to="/about" className="btn-outline rounded-pill px-4 py-2">Know More</Button>
                                <a href={portfolioData.contact.resume} download className="btn btn-outline rounded-pill px-4 py-2">Download CV</a>
                            </div>
                        </motion.div>
                    </Col>
                    <Col lg={5} className="d-none d-lg-block">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="hero-image-container"
                        >
                            <div className="floating-blob"></div>
                            <div className="hero-overlay-card glass-card p-4">
                                <div className="text-center">
                                    <h3>5+ Years</h3>
                                    <p className="m-0 text-dim">Experience</p>
                                </div>
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Home;
