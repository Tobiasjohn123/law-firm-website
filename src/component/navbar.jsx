import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Practice Areas', path: '/practice-areas' },
    { name: 'Attorneys', path: '/attorneys' },
    { name: 'Case Results', path: '/case-results' },
    { name: 'Insights', path: '/insights' },
    { name: 'Contact', path: '/contact' },
  ];

  const menuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: {
      opacity: 1, x: 0,
      transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] }
    },
    exit: {
      opacity: 0, x: '100%',
      transition: { duration: 0.3, ease: [0.76, 0, 0.24, 1] }
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { delay: 0.1 + i * 0.07, duration: 0.4, ease: 'easeOut' }
    }),
  };

  return (
    <>
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        className={`navbar-wrapper ${scrolled ? 'navbar-scrolled' : ''}`}
      >
        <div className="navbar-inner">

          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <div className="logo-container">
              <span className="logo-icon">⚖️</span>
              <div className="logo-text">
                <span className="logo-main">
                  VANGUARD <span className="logo-gold">JURIS</span>
                </span>
                <span className="logo-tagline">ELITE COUNSEL</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav with kinetic entrance */}
          <div className="navbar-desktop">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                className="nav-item-wrapper"
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
              >
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `nav-link-premium ${isActive ? 'active' : ''}`
                  }
                >
                  {link.name}
                  <span className="nav-gold-dot" />
                </NavLink>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + navLinks.length * 0.06, duration: 0.4, ease: 'easeOut' }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="navbar-cta"
          >
            FREE CONSULTATION →
          </motion.button>

          {/* Mobile Toggle */}
          <button
            className={`mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="mobile-menu-overlay"
          >
            <div className="mobile-menu-container">

              <div className="mobile-menu-logo">
                VANGUARD <span>JURIS</span>
              </div>

              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `mobile-nav-link ${isActive ? 'active' : ''}`
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}

              <div className="mobile-menu-divider" />

              <motion.button
                className="mobile-cta"
                onClick={() => setMobileMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
              >
                FREE CONSULTATION →
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
