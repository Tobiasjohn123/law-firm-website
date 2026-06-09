import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Container, Navbar as BsNavbar, Nav } from 'react-bootstrap'
import { motion, AnimatePresence } from 'framer-motion'
import '../component/navbar.css'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Practice Areas', path: '/practice-areas' },
    { name: 'Attorneys', path: '/attorneys' },
    { name: 'Case Results', path: '/case-results' },
    { name: 'Insights', path: '/insights' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <>
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        className={`navbar-wrapper ${scrolled ? 'navbar-scrolled' : ''}`}
      >
        <Container>
          <div className="navbar-inner">
            {/* Logo with animation */}
            <Link to="/" className="navbar-logo">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="logo-container"
              >
                <span className="logo-icon">⚖️</span>
                <div className="logo-text">
                  <span className="logo-main">VANGUARD <span className="logo-gold">JURIS</span></span>
                  <span className="logo-tagline">ELITE COUNSEL</span>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="navbar-desktop">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="nav-item-wrapper"
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => 
                      `nav-link-premium ${isActive ? 'active' : ''}`
                    }
                  >
                    {link.name}
                    <span className="nav-gold-dot"></span>
                  </NavLink>
                </motion.div>
              ))}
            </div>

            {/* CTA Button with animation */}
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'var(--law-gold)', color: 'var(--law-navy)' }}
              whileTap={{ scale: 0.95 }}
              className="navbar-cta"
            >
              <span className="cta-text">FREE CONSULTATION</span>
              <span className="cta-arrow">→</span>
            </motion.button>

            {/* Mobile Toggle Button */}
            <button 
              className={`mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </Container>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="mobile-menu-overlay"
          >
            <div className="mobile-menu-container">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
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
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mobile-cta"
              >
                FREE CONSULTATION
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar