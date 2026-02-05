import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        window.scrollTo(0, 0);
    }, [location]);

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <motion.header
            className={`header ${isScrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <div className="header-content">
                    <Link to="/" className="logo">
                        <img
                            src="/images/congress Symbol.png"
                            alt="Congress Symbol"
                            className="logo-image"
                        />
                        <div className="logo-text">
                            <span className="logo-name">Vijaykumar Nagineni</span>
                            <span className="logo-subtitle">KKC National Coordinator</span>
                        </div>
                    </Link>

                    <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
                        <Link to="/about" className={`nav-link ${isActive('/about')}`}>
                            About
                        </Link>
                        <Link to="/leadership" className={`nav-link ${isActive('/leadership')}`}>
                            Leadership
                        </Link>
                        <Link to="/initiatives" className={`nav-link ${isActive('/initiatives')}`}>
                            Initiatives
                        </Link>
                        <Link to="/gallery" className={`nav-link ${isActive('/gallery')}`}>
                            Gallery
                        </Link>
                        <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>
                            Contact
                        </Link>
                        <Link to="/contact" className="btn btn-primary btn-sm">
                            Join Movement
                        </Link>
                    </nav>

                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </motion.header>
    );
};

export default Header;
