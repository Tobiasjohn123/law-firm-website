import { useState, useEffect, useRef } from 'react';
import { Container } from 'react-bootstrap';
import { motion, useInView, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  FaGavel, 
  FaShieldAlt, 
  FaChartLine, 
  FaBuilding, 
  FaBriefcase,
  FaArrowRight,
  FaCheckCircle
} from 'react-icons/fa';
import '../expertise/expertise.css';

const PracticeAreas = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const practiceAreas = [
    {
      id: 1,
      icon: FaGavel,
      title: 'Corporate Litigation',
      description: 'Strategic defense and aggressive advocacy for Fortune 500 companies in high-stakes disputes. We protect corporate interests with a relentless focus on resolution.',
      features: ['Shareholder Disputes', 'Class Action Defense', 'Regulatory Investigations', 'Contractual Disputes'],
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
      size: 'large',
    },
    {
      id: 2,
      icon: FaShieldAlt,
      title: 'Intellectual Property',
      description: 'Protecting innovation through patent litigation, trademark enforcement, and trade secret protection.',
      features: ['Patent Portfolio Mgmt', 'Trademark Strategy', 'Tech Licensing'],
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80',
      size: 'small',
    },
    {
      id: 3,
      icon: FaChartLine,
      title: 'Private Equity & M&A',
      description: 'Navigating complex transactions with precision and unmatched market intelligence.',
      features: ['Buy-side Advisory', 'Venture Capital', 'Due Diligence'],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      size: 'medium',
    },
    {
      id: 4,
      icon: FaBuilding,
      title: 'White Collar Defense',
      description: 'Discreet and effective representation for high-profile regulatory and criminal matters. Our reputation is built on silence and success.',
      features: ['SEC Compliance', 'Crisis Management', 'Internal Audits', 'Global Investigations'],
      image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80',
      size: 'large',
    },
  ];

  const handleConsultation = () => {
    navigate('/contact');
  };

  // ─── ANIMATION VARIANTS ───
  const fadeUp = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const fadeIn = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 1.2, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.96 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        delay: i * 0.08, 
        duration: 0.5, 
        type: 'spring', 
        stiffness: 100, 
        damping: 18 
      },
    }),
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.3 + i * 0.06, duration: 0.4 },
    }),
  };

  const goldLineVariants = {
    hidden: { width: 0, opacity: 0 },
    visible: { 
      width: 80, 
      opacity: 1,
      transition: { duration: 0.8, delay: 0.25, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <section className="practice-areas-page" ref={sectionRef}>
      {/* ─── BACKGROUND LAYERS ─── */}
      <div className="pa-bg-base"></div>
      <div className="pa-bg-gradient"></div>
      <div className="pa-bg-gold-glow"></div>
      <div className="pa-bg-grid"></div>

      {/* ─── FLOATING PARTICLES ─── */}
      <div className="pa-particles">
        {[...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className="particle" 
            style={{ 
              animationDelay: `${i * 0.5}s`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              animationDuration: `${Math.random() * 15 + 10}s`,
            }} 
          />
        ))}
      </div>

      {/* ─── HERO SECTION ─── */}
      <div className="pa-hero-container">
        <motion.div 
          className="pa-hero-image"
          variants={fadeIn}
          initial="hidden"
          animate={controls}
        >
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80" 
            alt="Corporate Architecture"
            className="pa-hero-img"
          />
          <div className="pa-hero-overlay"></div>
        </motion.div>

        <Container className="pa-hero-content">
          <motion.div
            className="pa-hero-text"
            initial="hidden"
            animate={controls}
            variants={staggerContainer}
          >
            <motion.h1 variants={fadeUp} className="pa-hero-title">
              Our <span className="pa-hero-gold">Expertise</span>
            </motion.h1>
            
            <motion.div variants={goldLineVariants} className="pa-gold-line" />
            
            <motion.p variants={fadeUp} className="pa-hero-subtitle">
              A multidisciplinary approach to legal excellence, combining deep industry knowledge with innovative strategy to solve the world's most complex challenges.
            </motion.p>
          </motion.div>
        </Container>
      </div>

      {/* ─── PRACTICE AREAS GRID ─── */}
      <Container className="pa-container">
        <motion.div
          className="pa-grid"
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
        >
          {/* Corporate Litigation - Large */}
          <motion.div
            custom={0}
            variants={cardVariants}
            className="pa-card-wrapper pa-card-large"
          >
            <div className="pa-card">
              <div className="pa-card-image">
                <img 
                  src={practiceAreas[0].image} 
                  alt={practiceAreas[0].title}
                />
                <div className="pa-card-image-overlay"></div>
              </div>
              <div className="pa-card-content">
                <div className="pa-card-header">
                  <div className="pa-card-icon">
                    <FaGavel />
                  </div>
                  <h3 className="pa-card-title">{practiceAreas[0].title}</h3>
                </div>
                <p className="pa-card-description">{practiceAreas[0].description}</p>
                <div className="pa-card-features">
                  {practiceAreas[0].features.map((feature, i) => (
                    <motion.div
                      key={i}
                      custom={i}
                      variants={featureVariants}
                      className="pa-card-feature"
                    >
                      <FaCheckCircle className="pa-feature-icon" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Intellectual Property - Small */}
          <motion.div
            custom={1}
            variants={cardVariants}
            className="pa-card-wrapper pa-card-small"
          >
            <div className="pa-card">
              <div className="pa-card-image">
                <img 
                  src={practiceAreas[1].image} 
                  alt={practiceAreas[1].title}
                />
                <div className="pa-card-image-overlay"></div>
              </div>
              <div className="pa-card-content">
                <div className="pa-card-header">
                  <div className="pa-card-icon">
                    <FaShieldAlt />
                  </div>
                  <h3 className="pa-card-title">{practiceAreas[1].title}</h3>
                </div>
                <p className="pa-card-description">{practiceAreas[1].description}</p>
                <div className="pa-card-features">
                  {practiceAreas[1].features.map((feature, i) => (
                    <motion.div
                      key={i}
                      custom={i}
                      variants={featureVariants}
                      className="pa-card-feature"
                    >
                      <FaCheckCircle className="pa-feature-icon" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Private Equity & M&A - Medium */}
          <motion.div
            custom={2}
            variants={cardVariants}
            className="pa-card-wrapper pa-card-medium"
          >
            <div className="pa-card">
              <div className="pa-card-image">
                <img 
                  src={practiceAreas[2].image} 
                  alt={practiceAreas[2].title}
                />
                <div className="pa-card-image-overlay"></div>
              </div>
              <div className="pa-card-content">
                <div className="pa-card-header">
                  <div className="pa-card-icon">
                    <FaChartLine />
                  </div>
                  <h3 className="pa-card-title">{practiceAreas[2].title}</h3>
                </div>
                <p className="pa-card-description">{practiceAreas[2].description}</p>
                <div className="pa-card-features">
                  {practiceAreas[2].features.map((feature, i) => (
                    <motion.div
                      key={i}
                      custom={i}
                      variants={featureVariants}
                      className="pa-card-feature"
                    >
                      <FaCheckCircle className="pa-feature-icon" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* White Collar Defense - Large */}
          <motion.div
            custom={3}
            variants={cardVariants}
            className="pa-card-wrapper pa-card-large"
          >
            <div className="pa-card">
              <div className="pa-card-image">
                <img 
                  src={practiceAreas[3].image} 
                  alt={practiceAreas[3].title}
                />
                <div className="pa-card-image-overlay"></div>
              </div>
              <div className="pa-card-content">
                <div className="pa-card-header">
                  <div className="pa-card-icon">
                    <FaBuilding />
                  </div>
                  <h3 className="pa-card-title">{practiceAreas[3].title}</h3>
                </div>
                <p className="pa-card-description">{practiceAreas[3].description}</p>
                <div className="pa-card-features">
                  {practiceAreas[3].features.map((feature, i) => (
                    <motion.div
                      key={i}
                      custom={i}
                      variants={featureVariants}
                      className="pa-card-feature"
                    >
                      <FaCheckCircle className="pa-feature-icon" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ─── CTA SECTION ─── */}
        <motion.div
          className="pa-cta"
          initial="hidden"
          animate={controls}
          variants={fadeUp}
          transition={{ delay: 0.6 }}
        >
          <div className="pa-cta-content">
            <h2 className="pa-cta-title">Secure Your Legacy</h2>
            <p className="pa-cta-text">
              Consult with our elite legal team to develop a strategy that safeguards your assets and your future.
            </p>
            <div className="pa-cta-buttons">
              <button className="pa-cta-primary" onClick={handleConsultation}>
                Schedule Consultation
                <FaArrowRight />
              </button>
              <button className="pa-cta-secondary" onClick={() => navigate('/practice-areas')}>
                View Practice Areas
              </button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default PracticeAreas;