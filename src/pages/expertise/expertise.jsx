import { useState, useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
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
import './PracticeAreas.css';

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
    {
      id: 5,
      icon: FaBriefcase,
      title: 'Real Estate & Infrastructure',
      description: 'Structuring landmark developments and institutional investment portfolios across global markets.',
      features: ['Development Projects', 'Real Estate Finance', 'Zoning & Permits'],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      size: 'medium',
    },
    {
      id: 6,
      icon: FaShieldAlt,
      title: 'Tax & Regulatory',
      description: 'Ensuring seamless compliance within evolving global tax frameworks.',
      features: ['Tax Compliance', 'Regulatory Strategy', 'Cross-border Advisory'],
      image: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=800&q=80',
      size: 'small',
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

  const fadeLeft = {
    hidden: { opacity: 0, x: -50, filter: 'blur(8px)' },
    visible: { 
      opacity: 1, 
      x: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 50, filter: 'blur(8px)' },
    visible: { 
      opacity: 1, 
      x: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] },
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
      width: 100, 
      opacity: 1,
      transition: { duration: 0.8, delay: 0.25, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const imageVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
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

      <Container>
        {/* ─── HEADER ─── */}
        <motion.div
          className="pa-header"
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="pa-badge">
            <span className="badge-dot"></span>
            Global Practice Areas
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="pa-title">
            Our <span className="pa-title-gold">Expertise</span>
          </motion.h1>
          
          <motion.div variants={goldLineVariants} className="pa-gold-line" />
          
          <motion.p variants={fadeUp} className="pa-subtitle">
            A multidisciplinary approach to legal excellence, combining deep industry knowledge with innovative strategy to solve the world's most complex challenges.
          </motion.p>
        </motion.div>

        {/* ─── PRACTICE AREAS GRID ─── */}
        <motion.div
          className="pa-grid"
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
        >
          {practiceAreas.map((area, index) => {
            const IconComponent = area.icon;
            const isLarge = area.size === 'large';
            const isMedium = area.size === 'medium';
            const colSpan = isLarge ? 'lg:col-span-8' : (isMedium ? 'lg:col-span-6' : 'lg:col-span-4');

            return (
              <motion.div
                key={area.id}
                custom={index}
                variants={cardVariants}
                className={`pa-card-wrapper ${colSpan}`}
              >
                <div className={`pa-card ${isLarge ? 'pa-card-large' : ''}`}>
                  {/* Image */}
                  <div className="pa-card-image">
                    <motion.img 
                      src={area.image} 
                      alt={area.title}
                      variants={imageVariants}
                      initial="hidden"
                      animate="visible"
                    />
                    <div className="pa-card-image-overlay"></div>
                  </div>

                  {/* Content */}
                  <div className="pa-card-content">
                    <div className="pa-card-header">
                      <div className="pa-card-icon">
                        <IconComponent />
                      </div>
                      <h3 className="pa-card-title">{area.title}</h3>
                    </div>

                    <p className="pa-card-description">{area.description}</p>

                    {/* Features */}
                    <div className="pa-card-features">
                      {area.features.map((feature, i) => (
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
            );
          })}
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