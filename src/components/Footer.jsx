import { Link } from 'react-router-dom';
import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-column">
                            <div className="footer-brand">
                                <img
                                    src="/images/congress-symbol.png"
                                    alt="Congress Symbol"
                                    className="footer-logo"
                                />
                                <h3>Vijaykumar Nagineni</h3>
                            </div>
                            <p className="footer-tagline">
                                National Coordinator, Kamgar & Karamchari Congress
                                <br />
                                Telangana State In-Charge
                            </p>
                            <p className="footer-description">
                                Dedicated to championing worker rights, social justice, and empowering
                                India's unorganised workforce through the Indian National Congress.
                            </p>
                        </div>

                        <div className="footer-column">
                            <h4>Quick Links</h4>
                            <ul className="footer-links">
                                <li><Link to="/about">About</Link></li>
                                <li><Link to="/leadership">Leadership</Link></li>
                                <li><Link to="/initiatives">Initiatives</Link></li>
                                <li><Link to="/gallery">Gallery</Link></li>
                                <li><Link to="/contact">Contact</Link></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4>Key Initiatives</h4>
                            <ul className="footer-links">
                                <li><Link to="/initiatives">MGNREGA Support</Link></li>
                                <li><Link to="/initiatives">Street Vendor Protection</Link></li>
                                <li><Link to="/initiatives">Gig Worker Welfare</Link></li>
                                <li><Link to="/initiatives">Social Security</Link></li>
                                <li><Link to="/initiatives">Labour Mobilization</Link></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4>Party Affiliations</h4>
                            <ul className="footer-links">
                                <li><a href="https://www.inc.in" target="_blank" rel="noopener noreferrer">Indian National Congress</a></li>
                                <li><a href="https://www.kkcindia.co.in" target="_blank" rel="noopener noreferrer">Kamgar & Karamchari Congress</a></li>
                                <li><Link to="/about">Congress SC Cell</Link></li>
                                <li><Link to="/initiatives">Worker Welfare Programs</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <div className="footer-social">
                            <a href="#" aria-label="Twitter" className="social-link">
                                <FaTwitter />
                            </a>
                            <a href="#" aria-label="Facebook" className="social-link">
                                <FaFacebook />
                            </a>
                            <a href="#" aria-label="Instagram" className="social-link">
                                <FaInstagram />
                            </a>
                            <a href="#" aria-label="LinkedIn" className="social-link">
                                <FaLinkedin />
                            </a>
                            <a href="#" aria-label="YouTube" className="social-link">
                                <FaYoutube />
                            </a>
                        </div>

                        <div className="footer-copyright">
                            <p>
                                &copy; {currentYear} Vijaykumar Nagineni. All rights reserved.
                                <br />
                                <span className="footer-note">
                                    A proud member of the Indian National Congress family
                                </span>
                            </p>
                        </div>

                        <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
                            ↑
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
