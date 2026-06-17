import { useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion, useInView, useAnimation } from 'framer-motion';
import { 
  FaBalanceScale, 
  FaGavel, 
  FaShieldAlt, 
  FaBuilding, 
  FaDollarSign, 
  FaBriefcase,
  FaArrowRight 
} from 'react-icons/fa';
import '../home/practicearea.css';

const PracticeAreas = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const practiceAreas = [
    {
      id: 1,
      icon: FaBriefcase,
      title: 'Corporate & Securities',
      description: 'Strategic counsel for mergers, acquisitions, and complex corporate transactions.',
      features: ['Mergers & Acquisitions', 'Securities Law', 'Corporate Governance'],
    },
    {
      id: 2,
      icon: FaGavel,
      title: 'Litigation & Arbitration',
      description: 'Aggressive representation in high-stakes commercial disputes worldwide.',
      features: ['Commercial Litigation', 'International Arbitration', 'Class Actions'],
    },
    {
      id: 3,
      icon: FaShieldAlt,
      title: 'Intellectual Property',
      description: 'Protecting your innovations with comprehensive IP strategies.',
      features: ['Patent Prosecution', 'Trademark Law', 'IP Litigation'],
    },
    {
      id: 4,
      icon: FaDollarSign,
      title: 'Private Wealth',
      description: 'Bespoke legal structures for high-net-worth families and estates.',
      features: ['Estate Planning', 'Trust Administration', 'Family Offices'],
    },
    {
      id: 5,
      icon: FaBuilding,
      title: 'Real Estate & Infrastructure',
      description: 'Structuring landmark developments and institutional investment portfolios.',
      features: ['Development Projects', 'Real Estate Finance', 'Zoning & Permits'],
    },
    {
      id: 6,
      icon: FaBalanceScale,
      title: 'Tax & Regulatory',
      description: 'Ensuring seamless compliance within evolving global tax frameworks.',
      features: ['Tax Compliance', 'Regulatory Strategy', 'Cross-border Advisory'],
    },
  ];

  // Section animations
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)', 
      transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } 
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, delay: 0.15, ease: [0.23, 1, 0.32, 1] } 
    },
  };

  const goldLineVariants = {
    hidden: { width: 0, opacity: 0 },
    visible: { 
      width: 100, 
      opacity: 1, 
      transition: { duration: 0.8, delay: 0.25, ease: [0.23, 1, 0.32, 1] } 
    },
  };

  // Card animations
  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.94 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        delay: i * 0.08, 
        duration: 0.6, 
        type: 'spring', 
        stiffness: 100, 
        damping: 18 
      },
    }),
  };

  const iconVariants = {
    hidden: { opacity: 0, scale: 0, rotate: -25 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotate: 0, 
      transition: { duration: 0.5, delay: 0.1, type: 'spring', stiffness: 260 } 
    },
  };

  const titleCardVariants = {
    hidden: { opacity: 0, x: -25, filter: 'blur(6px)' },
    visible: { 
      opacity: 1, 
      x: 0, 
      filter: 'blur(0px)', 
      transition: { duration: 0.5, delay: 0.15 } 
    },
  };

  const descriptionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, delay: 0.25 } 
    },
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({ 
      opacity: 1, 
      x: 0, 
      transition: { delay: 0.35 + i * 0.07, duration: 0.4 } 
    }),
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { delay: 0.55, duration: 0.4 } 
    },
    hover: { 
      x: 6, 
      gap: '0.9rem', 
      transition: { duration: 0.2 } 
    },
    tap: { scale: 0.97 },
  };

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -8;
    const rotY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(15px)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  return (
    <section className="practice-areas-section" ref={ref}>
      {/* Background Layers - Rich and Premium */}
      <div className="practice-bg-base"></div>
      <div className="practice-bg-gradient-1"></div>
      <div className="practice-bg-gradient-2"></div>
      <div className="practice-bg-gold-glow"></div>
      <div className="practice-bg-grid"></div>

      <Container>
        {/* Section Header */}
        <motion.div
          className="practice-header"
          variants={sectionVariants}
          initial="hidden"
          animate={controls}
        >
          <motion.h2 className="practice-title" variants={titleVariants}>
            Practice <span className="practice-title-gold">Specializations</span>
          </motion.h2>
          
          <motion.div className="practice-gold-line" variants={goldLineVariants} />
          
          <motion.p className="practice-subtitle" variants={subtitleVariants}>
            Elite legal frameworks for high-net-worth ecosystems and complex global infrastructure.
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <Row className="practice-grid">
          {practiceAreas.map((area, index) => {
            const IconComponent = area.icon;
            return (
              <Col lg={4} md={6} sm={12} key={area.id} className="practice-col">
                <motion.div
                  className="practice-card"
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  animate={controls}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Gold top border accent */}
                  <div className="practice-card-gold-top"></div>
                  
                  {/* Glass overlay layer */}
                  <div className="practice-card-glass-overlay"></div>

                  {/* Icon with float animation */}
                  <motion.div
                    className="practice-card-icon-wrapper"
                    variants={iconVariants}
                    initial="hidden"
                    animate={controls}
                  >
                    <motion.div
                      className="practice-card-icon"
                      animate={{ 
                        y: [0, -6, 0],
                        rotate: [0, 3, 0, -3, 0]
                      }}
                      transition={{ 
                        duration: 2.5, 
                        repeat: Infinity, 
                        ease: 'easeInOut' 
                      }}
                    >
                      <IconComponent />
                    </motion.div>
                    <div className="practice-card-icon-glow"></div>
                  </motion.div>

                  {/* Title */}
                  <motion.h3
                    className="practice-card-title"
                    variants={titleCardVariants}
                    initial="hidden"
                    animate={controls}
                  >
                    {area.title}
                  </motion.h3>

                  {/* Description */}
                  <motion.p
                    className="practice-card-description"
                    variants={descriptionVariants}
                    initial="hidden"
                    animate={controls}
                  >
                    {area.description}
                  </motion.p>

                  {/* Features List */}
                  <div className="practice-card-features">
                    {area.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        className="practice-card-feature"
                        custom={i}
                        variants={featureVariants}
                        initial="hidden"
                        animate={controls}
                      >
                        <div className="practice-card-feature-dot"></div>
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    className="practice-card-button"
                    variants={buttonVariants}
                    initial="hidden"
                    animate={controls}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <span>EXPLORE PRACTICE</span>
                    <FaArrowRight className="practice-card-button-arrow" />
                  </motion.button>

                  {/* Corner accents */}
                  <div className="practice-card-corner-tr"></div>
                  <div className="practice-card-corner-bl"></div>
                  
                  {/* Shine effect */}
                  <div className="practice-card-shine"></div>
                </motion.div>
              </Col>
            );
          })}
        </Row>

        {/* Bottom CTA */}
        <motion.div
          className="practice-footer"
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <button className="practice-footer-button">
            <span>VIEW ALL PRACTICE AREAS</span>
            <FaArrowRight className="practice-footer-arrow" />
          </button>
        </motion.div>
      </Container>
    </section>
  );
};

export default PracticeAreas;