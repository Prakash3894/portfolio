import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation as SwiperNavigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css/effect-coverflow';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Projects = () => {
    const [activeIndex, setActiveIndex] = React.useState(0);
    const totalProjects = portfolioData.projects.length;

    return (
        <section className="projects-section py-5">
            <Container className="pt-5 mt-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title text-center mb-5">Portfolio Projects</h2>
                </motion.div>

                <div className="mb-5 position-relative">
                    <Swiper
                        modules={[SwiperNavigation, Pagination, Autoplay, EffectCoverflow]}
                        effect={'coverflow'}
                        grabCursor={true}
                        centeredSlides={true}
                        slidesPerView={'auto'}
                        coverflowEffect={{
                            rotate: 50,
                            stretch: 0,
                            depth: 100,
                            modifier: 1,
                            slideShadows: true,
                        }}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        loop={true}
                        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                        className="mySwiper px-5"
                        style={{ paddingBottom: '100px' }}
                    >
                        {portfolioData.projects.map((project, idx) => (
                            <SwiperSlide key={idx} style={{ maxWidth: '400px' }}>
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    className="h-100"
                                >
                                    <Card className="glass-card h-100 overflow-hidden text-light">
                                        <div className="project-img-placeholder bg-primary-o-10 d-flex align-items-center justify-content-center text-primary-light" style={{ height: '200px' }}>
                                            <h4 className="fw-bold">{project.title}</h4>
                                        </div>
                                        <Card.Body className="d-flex flex-column">
                                            <div className="d-flex flex-wrap gap-1 mb-3">
                                                {project.tech.map((t, id) => (
                                                    <Badge key={id} bg="primary" className="tech-badge">{t}</Badge>
                                                ))}
                                            </div>
                                            <Card.Title className="h5 mb-2">{project.title}</Card.Title>
                                            <Card.Text className="text-dim flex-grow-1">
                                                {project.description}
                                            </Card.Text>
                                            <Button href={project.link} variant="outline-primary" className="mt-3 w-100 rounded-pill btn-outline">Explore Project</Button>
                                        </Card.Body>
                                    </Card>
                                </motion.div>
                            </SwiperSlide>
                        ))}

                        {/* Custom Animated Counter Pagination */}
                        <div className="custom-pagination d-flex justify-content-center align-items-center gap-3 mt-4">
                            <motion.span
                                key={activeIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="h2 text-primary fw-bold mb-0"
                            >
                                {String(activeIndex + 1).padStart(2, '0')}
                            </motion.span>
                            <span className="h4 text-dim mb-0">/</span>
                            <span className="h4 text-dim mb-0">{String(totalProjects).padStart(2, '0')}</span>
                        </div>
                    </Swiper>
                </div>
            </Container>
        </section>
    );
};

export default Projects;
