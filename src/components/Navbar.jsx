import React from 'react';
import { NavLink } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaTerminal } from 'react-icons/fa';

const Navigation = () => {
  return (
    <Navbar expand="lg" variant="dark" fixed="top" className="custom-navbar">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="d-flex align-items-center gap-2">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 1, repeat: Infinity, repeatDelay: 3 }}
          >
            <FaTerminal size={24} className="text-primary" />
          </motion.div>
          <span className="fw-bold tracking-tight">Prakash.dev</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-3">
            <Nav.Link as={NavLink} to="/" end className={({ isActive }) => isActive ? 'active-link' : ''}>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/about" className={({ isActive }) => isActive ? 'active-link' : ''}>About</Nav.Link>
            <Nav.Link as={NavLink} to="/projects" className={({ isActive }) => isActive ? 'active-link' : ''}>Projects</Nav.Link>
            <Nav.Link as={NavLink} to="/contact" className={({ isActive }) => isActive ? 'active-link' : ''}>Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
