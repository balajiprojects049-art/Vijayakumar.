import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHandsHelping, FaUsers, FaGavel } from 'react-icons/fa';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero-section">
            <div className="hero-pattern"></div>
            <div className="container">
                <div className="hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.h1
                            className="hero-title"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            Vijaykumar Nagineni
                        </motion.h1>

                        <motion.div
                            className="hero-subtitle"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            <span className="subtitle-badge">National Coordinator</span>
                            <span className="subtitle-text">Kamgar & Karamchari Congress</span>
                            <span className="subtitle-badge">Telangana State In-Charge</span>
                        </motion.div>

                        <motion.p
                            className="hero-description"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                        >
                            Championing the rights of unorganised workers, promoting social justice,
                            and empowering Telangana's labor force through dedicated leadership and
                            advocacy under the Indian National Congress.
                        </motion.p>

                        <motion.div
                            className="hero-stats"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.6 }}
                        >
                            <div className="stat-item">
                                <FaUsers className="stat-icon" />
                                <div className="stat-content">
                                    <h3>45 Cr+</h3>
                                    <p>Unorganised Workers</p>
                                </div>
                            </div>
                            <div className="stat-item">
                                <FaHandsHelping className="stat-icon" />
                                <div className="stat-content">
                                    <h3>100%</h3>
                                    <p>Committed to Welfare</p>
                                </div>
                            </div>
                            <div className="stat-item">
                                <FaGavel className="stat-icon" />
                                <div className="stat-content">
                                    <h3>Social</h3>
                                    <p>Justice Advocate</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="hero-cta"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 0.6 }}
                        >
                            <Link to="/about" className="btn btn-primary">
                                Learn More
                            </Link>
                            <Link to="/contact" className="btn btn-outline">
                                Join Movement
                            </Link>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="hero-image"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="image-frame">
                            <div className="tricolor-border"></div>
                            <img
                                src="/images/event-1.jpg"
                                alt="Vijaykumar Nagineni - KKC National Coordinator"
                                className="profile-image"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="hero-wave">
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="#EE5A1C"></path>
                    <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="#EE5A1C"></path>
                    <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="#EE5A1C"></path>
                </svg>
            </div>
        </section>
    );
};

export default HeroSection;
