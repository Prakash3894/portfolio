import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import axios from 'axios';

const Contact = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        setLoading(true);
        setStatus(null);
        try {
            const response = await axios.post('https://prakash-dev-space.vercel.app/api/contact', data);
            setStatus({ type: 'success', message: 'Message sent successfully!' });
            reset();
        } catch (error) {
            console.error('Submission error:', error);
            setStatus({ type: 'danger', message: 'Failed to send message. Is the backend running?' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact-section py-5">
            <Container className="pt-5 mt-5">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title text-center mb-5">Get In Touch</h2>
                </motion.div>

                <Row className="justify-content-center">
                    <Col lg={8}>
                        <div className="glass-card p-5">
                            {status && <Alert variant={status.type} className="mb-4">{status.message}</Alert>}
                            <Form onSubmit={handleSubmit(onSubmit)}>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="text-dim">Your Name</Form.Label>
                                            <Form.Control
                                                type="text"
                                                {...register('name', { required: 'Name is required' })}
                                                isInvalid={!!errors.name}
                                                className="bg-dark text-light border-secondary"
                                            />
                                            <Form.Control.Feedback type="invalid">{errors.name?.message}</Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="text-dim">Your Email</Form.Label>
                                            <Form.Control
                                                type="email"
                                                {...register('email', { required: 'Email is required' })}
                                                isInvalid={!!errors.email}
                                                className="bg-dark text-light border-secondary"
                                            />
                                            <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                </Row>
                                <Form.Group className="mb-4">
                                    <Form.Label className="text-dim">Subject</Form.Label>
                                    <Form.Control
                                        type="text"
                                        {...register('subject', { required: 'Subject is required' })}
                                        isInvalid={!!errors.subject}
                                        className="bg-dark text-light border-secondary"
                                    />
                                    <Form.Control.Feedback type="invalid">{errors.subject?.message}</Form.Control.Feedback>
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="text-dim">Message</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={5}
                                        {...register('message', { required: 'Message is required' })}
                                        isInvalid={!!errors.message}
                                        className="bg-dark text-light border-secondary"
                                    />
                                    <Form.Control.Feedback type="invalid">{errors.message?.message}</Form.Control.Feedback>
                                </Form.Group>
                                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Button
                                        type="submit"
                                        className="btn-primary w-100 rounded-pill py-3"
                                        disabled={loading}
                                    >
                                        {loading ? 'Sending...' : 'Send Message'}
                                    </Button>
                                </motion.div>
                            </Form>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Contact;
