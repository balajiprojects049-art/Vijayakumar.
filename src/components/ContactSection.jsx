import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaUser, FaEnvelope, FaPhone, FaCommentDots, FaPaperPlane } from 'react-icons/fa';
import './ContactSection.css';

const ContactSection = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Form submission logic would go here
        console.log('Form submitted:', formData);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', phone: '', message: '' });
        }, 3000);
    };

    return (
        <section id="contact" className="contact-section section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Join the Movement</h2>
                    <p>Connect with us to support worker welfare and social justice</p>
                </motion.div>

                <motion.div
                    ref={ref}
                    className="contact-content"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        <h3>Get Involved</h3>
                        <p className="contact-description">
                            Whether you're a worker seeking support, a volunteer wanting to join our cause,
                            or someone interested in learning more about our initiatives, we'd love to hear from you.
                        </p>

                        <div className="contact-points">
                            <div className="contact-point">
                                <div className="point-icon">
                                    <FaUser />
                                </div>
                                <div className="point-text">
                                    <h4>Workers & Community</h4>
                                    <p>Seeking support or information about your rights</p>
                                </div>
                            </div>

                            <div className="contact-point">
                                <div className="point-icon">
                                    <FaPaperPlane />
                                </div>
                                <div className="point-text">
                                    <h4>Volunteers</h4>
                                    <p>Join our movement for social justice and labour welfare</p>
                                </div>
                            </div>

                            <div className="contact-point">
                                <div className="point-icon">
                                    <FaCommentDots />
                                </div>
                                <div className="point-text">
                                    <h4>Inquiries</h4>
                                    <p>Questions about KKC initiatives or Congress policies</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-form-wrapper"
                        initial={{ opacity: 0, x: 30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        {isSubmitted ? (
                            <div className="success-message">
                                <div className="success-icon">✓</div>
                                <h3>Thank You!</h3>
                                <p>Your message has been received. We'll get back to you soon.</p>
                            </div>
                        ) : (
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name">
                                        <FaUser /> Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">
                                        <FaEnvelope /> Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">
                                        <FaPhone /> Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">
                                        <FaCommentDots /> Your Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        placeholder="Tell us how we can help or how you'd like to get involved..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-submit">
                                    <FaPaperPlane /> Send Message
                                </button>
                            </form>
                        )}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;
