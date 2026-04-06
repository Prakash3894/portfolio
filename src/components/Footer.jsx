import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer-area section-padding">
            <Container>
                <Row className="text-center">
                    <Col lg={12}>
                        <div className="footer-content">
                            <h3 className="mb-4">Let's Connect</h3>
                            <div className="social-links d-flex justify-content-center gap-4 mb-4">
                                <a href="https://linkedin.com/in/gm-prakash-38" target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin size={30} /></a>
                                <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon"><FaGithub size={30} /></a>
                                <a href="mailto:gm.prakash38@gmail.com" className="social-icon"><FaEnvelope size={30} /></a>
                            </div>
                            <p className="text-dim">© {new Date().getFullYear()} Prakash Gunasekaran. All rights reserved.</p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
