import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  FaGavel, 
  FaShieldAlt, 
  FaUsers, 
  FaBuilding, 
  FaGlobe, 
  FaBalanceScale,
  FaUserTie,
  FaMedal,
  FaStar,
  FaTrophy,
  FaSearch,
  FaBars,
  FaArrowRight,
  FaChevronDown,
  FaHome,
  FaChartLine,
  FaBook,
  FaHandsHelping,
  FaAward,
  FaGraduationCap,
  FaHandshake,
  FaClock,
  FaFileContract,
  FaGlobeAmericas,
  FaRocket,
  FaUniversity,
  FaRegHandshake
} from 'react-icons/fa';
import '../about/about.css';

const About = () => {
  const [counters, setCounters] = useState({
    years: 0,
    cases: 0,
    success: 0,
    attorneys: 0,
    offices: 0,
    value: 0,
    awards: 0,
    proBono: 0
  });
  
  const [activePhilosophy, setActivePhilosophy] = useState('Integrity');
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const heroRef = useRef(null);

  // Scroll animations
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.6]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.98]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCounters();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const startCounters = () => {
    const targets = { 
      years: 30, 
      cases: 500, 
      success: 98, 
      attorneys: 12, 
      offices: 3, 
      value: 42,
      awards: 15,
      proBono: 15000
    };
    const duration = 2500;
    const steps = 80;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounters({
        years: Math.round(progress * targets.years),
        cases: Math.round(progress * targets.cases),
        success: Math.round(progress * targets.success),
        attorneys: Math.round(progress * targets.attorneys),
        offices: Math.round(progress * targets.offices),
        value: Math.round(progress * targets.value),
        awards: Math.round(progress * targets.awards),
        proBono: Math.round(progress * targets.proBono)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, interval);
  };

  // 3D Tilt effect for cards
  useEffect(() => {
    const cards = cardsRef.current.filter(card => card !== null);
    if (!cards.length) return;

    const handleMouseMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      card.style.transform = `
        perspective(1200px)
        rotateY(${x * 12}deg)
        rotateX(${y * -8}deg)
        translateY(-8px)
      `;
    };

    const handleMouseLeave = (card) => {
      card.style.transform = `
        perspective(1200px)
        rotateY(0deg)
        rotateX(0deg)
        translateY(0px)
      `;
    };

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => handleMouseMove(e, card));
      card.addEventListener('mouseleave', () => handleMouseLeave(card));
    });

    return () => {
      cards.forEach(card => {
        if (card) {
          card.removeEventListener('mousemove', (e) => handleMouseMove(e, card));
          card.removeEventListener('mouseleave', () => handleMouseLeave(card));
        }
      });
    };
  }, []);

  const philosophyData = {
    Integrity: {
      text: "Our integrity is the bedrock of our reputation. We operate with radical transparency and absolute confidentiality.",
      icon: FaShieldAlt
    },
    Excellence: {
      text: "We pursue perfection in every case, leaving no stone unturned in our preparation and execution.",
      icon: FaStar
    },
    Results: {
      text: "We measure our success by the outcomes we achieve for our clients — nothing less than victory.",
      icon: FaTrophy
    }
  };

  const leadership = [
    {
      name: 'Arthur Vance',
      title: 'Managing Partner',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80',
      specialty: 'Corporate Litigation',
      experience: '25+ years'
    },
    {
      name: 'Sarah Sterling',
      title: 'Senior Partner',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
      specialty: 'International Arbitration',
      experience: '20+ years'
    },
    {
      name: 'James Morrison',
      title: 'Partner',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
      specialty: 'Intellectual Property',
      experience: '15+ years'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  const heroTitle = "The Legacy of Excellence";
  const heroWords = heroTitle.split(' ');

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      {/* ============================================
         HERO SECTION WITH FULL BACKGROUND
      ============================================ */}
      <motion.div 
        className="about-hero-wrapper"
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        {/* Hero Background Layer */}
        <div className="hero-background">
          <div className="hero-background-image">
            <div className="hero-overlay-gradient" />
            <div className="hero-overlay-dark" />
          </div>
          <div className="hero-ambient-glow" />
        </div>

        {/* Floating particles */}
        <div className="hero-particles">
          <div className="particle particle-1" />
          <div className="particle particle-2" />
          <div className="particle particle-3" />
          <div className="particle particle-4" />
          <div className="particle particle-5" />
        </div>

        {/* Hero Content */}
        <div className="about-hero">
     

          <motion.h1 
            className="about-hero-title"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {heroWords.map((word, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={{
                  hidden: { opacity: 0, y: 30, rotateX: 15 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    transition: {
                      delay: i * 0.08,
                      duration: 0.6,
                      ease: [0.23, 1, 0.32, 1]
                    }
                  }
                }}
                style={{ display: 'inline-block', marginRight: '0.2em' }}
              >
                {word === 'Excellence' ? (
                  <em>{word}</em>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div 
            className="hero-divider"
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 0.8, duration: 1.5 }}
          />

          <motion.p 
            className="about-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            A multi-generational odyssey of intellectual rigor, strategic victory, 
            and unwavering commitment to justice.
          </motion.p>

          <motion.div 
            className="hero-stats-mini"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <div className="hero-stat-mini">
              <span>{counters.years}+</span>
              <label>Years</label>
            </div>
            <div className="hero-stat-mini-divider" />
            <div className="hero-stat-mini">
              <span>{counters.cases}+</span>
              <label>Cases Won</label>
            </div>
            <div className="hero-stat-mini-divider" />
            <div className="hero-stat-mini">
              <span>{counters.attorneys}</span>
              <label>Attorneys</label>
            </div>
            <div className="hero-stat-mini-divider" />
            <div className="hero-stat-mini">
              <span>{counters.offices}</span>
              <label>Offices</label>
            </div>
          </motion.div>

          <motion.div 
            className="about-scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <span>Scroll</span>
            <FaChevronDown />
          </motion.div>
        </div>
      </motion.div>

      {/* ============================================
         SECTION: MAIN CONTENT
      ============================================ */}
      <div className="about-content-wrapper">

        {/* ============================================
           SECTION 1: ACT I - THE HERITAGE
        ============================================ */}
        <motion.div 
          className="act-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="act-badge">ACT I</motion.div>
          <motion.h2 variants={itemVariants} className="act-title">The Foundation</motion.h2>
          <motion.p variants={itemVariants} className="act-quote">
            "Founded in 1995, Vanguard Juris was built on the principle that 
            exceptional legal counsel should be accessible, strategic, and unwavering."
          </motion.p>
          <motion.div 
            variants={itemVariants} 
            className="heritage-card glass-panel"
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
          >
            <div className="heritage-image">
              <div 
                className="heritage-image-bg"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  width: '100%',
                  height: '100%'
                }}
              />
            </div>
            <div className="heritage-content">
              <p className="heritage-text">
                Our story began with a singular focus: to redefine the architecture 
                of legal defense through a combination of traditional wisdom and modern innovation.
              </p>
              <div className="heritage-tags">
                <span>⚖️ Established 1995</span>
                <span>🏛️ Two Founding Partners</span>
                <span>🌍 Global Vision</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ============================================
           SECTION 2: WHY VANGUARD JURIS
        ============================================ */}
        <motion.div 
          className="why-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="why-header">
            <span className="why-eyebrow">Why Vanguard Juris</span>
            <h2 className="why-title">The Vanguard Difference</h2>
          </motion.div>
          <div className="why-grid">
            <motion.div 
              variants={itemVariants} 
              className="why-card glass-panel-elevated"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <FaBalanceScale className="why-icon" />
              <h3>Strategic Excellence</h3>
              <p>Every case is approached with a battle-tested strategy designed for victory.</p>
            </motion.div>
            <motion.div 
              variants={itemVariants} 
              className="why-card glass-panel-elevated"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <FaHandshake className="why-icon" />
              <h3>Client First</h3>
              <p>Your goals become our mission. We measure success by your satisfaction.</p>
            </motion.div>
            <motion.div 
              variants={itemVariants} 
              className="why-card glass-panel-elevated"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <FaGlobeAmericas className="why-icon" />
              <h3>Global Reach</h3>
              <p>With offices across three continents, we serve clients wherever they are.</p>
            </motion.div>
          </div>
        </motion.div>

        {/* ============================================
           SECTION 3: ARCHITECTURE OF EXCELLENCE
        ============================================ */}
        <motion.div 
          className="architecture-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="architecture-title">
            Architecture of Excellence
          </motion.h2>
          <div className="architecture-grid">
            <motion.div 
              variants={itemVariants}
              className="architecture-card glass-panel-elevated"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="architecture-card-header">
                <FaBalanceScale className="architecture-icon" />
                <h3>Strategic Precedent</h3>
              </div>
              <p>We don't just follow the law; we shape it. Our methodology involves identifying leverage points in existing case law to build immovable defenses.</p>
            </motion.div>
            <motion.div 
              variants={itemVariants}
              className="architecture-card glass-panel-elevated"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="architecture-card-header">
                <FaBuilding className="architecture-icon" />
                <h3>Bespoke Frameworks</h3>
              </div>
              <p>Every client is a unique entity. We construct custom legal frameworks that protect assets across multi-national jurisdictions.</p>
            </motion.div>
          </div>
        </motion.div>

        {/* ============================================
           SECTION 4: GLOBAL FOOTPRINT
        ============================================ */}
        <motion.div 
          className="global-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.span variants={itemVariants} className="global-eyebrow">Cross-Border Reach</motion.span>
          <motion.h2 
            variants={itemVariants} 
            className="global-title"
          >
            ${counters.value}B+
          </motion.h2>
          <motion.p variants={itemVariants} className="global-label">Total Litigation Value</motion.p>
          <motion.div 
            variants={itemVariants} 
            className="global-map glass-panel"
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
          >
            <div 
              className="global-map-image"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '100%',
                height: '100%'
              }}
            />
          </motion.div>
          <motion.ul variants={containerVariants} className="global-list">
            <motion.li variants={itemVariants}>
              <span className="global-dot" />
              Fortune 500 Risk Mitigation
            </motion.li>
            <motion.li variants={itemVariants}>
              <span className="global-dot" />
              Sovereign Wealth Consultation
            </motion.li>
            <motion.li variants={itemVariants}>
              <span className="global-dot" />
              High-Stakes Arbitrations
            </motion.li>
          </motion.ul>
        </motion.div>

        {/* ============================================
           SECTION 5: ACT II - THE EVOLUTION
        ============================================ */}
        <motion.div 
          className="act-section act-section--two"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="act-badge">ACT II</motion.div>
          <motion.h2 variants={itemVariants} className="act-title">The Evolution</motion.h2>
          <motion.p variants={itemVariants} className="act-text">
            What began as a visionary partnership between two jurists has matured 
            into a global multi-specialty powerhouse, housing over 200 of the 
            world's most disciplined legal minds.
          </motion.p>
          <motion.div 
            variants={containerVariants} 
            className="evolution-stats"
          >
            <motion.div 
              variants={itemVariants} 
              className="stat-card glass-panel"
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              <span className="stat-card-number">{counters.offices}</span>
              <span className="stat-card-label">Global Offices</span>
            </motion.div>
            <motion.div 
              variants={itemVariants} 
              className="stat-card glass-panel"
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              <span className="stat-card-number">{counters.years}+</span>
              <span className="stat-card-label">Years of Excellence</span>
            </motion.div>
            <motion.div 
              variants={itemVariants} 
              className="stat-card glass-panel"
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              <span className="stat-card-number">{counters.awards}</span>
              <span className="stat-card-label">Industry Awards</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ============================================
           SECTION 6: CORE PHILOSOPHY
        ============================================ */}
        <motion.div 
          className="philosophy-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="philosophy-title">Core Philosophy</motion.h2>
          <motion.div variants={itemVariants} className="philosophy-tabs">
            {['Integrity', 'Excellence', 'Results'].map((item) => (
              <motion.button
                key={item}
                className={`philosophy-tab ${activePhilosophy === item ? 'active' : ''}`}
                onClick={() => setActivePhilosophy(item)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.button>
            ))}
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.div 
              key={activePhilosophy}
              className="philosophy-content glass-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {React.createElement(philosophyData[activePhilosophy].icon, { className: 'philosophy-icon' })}
              <p>{philosophyData[activePhilosophy].text}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ============================================
           SECTION 7: LEADERSHIP SPOTLIGHT
        ============================================ */}
        <motion.div 
          className="leadership-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="leadership-header">
            <span className="leadership-eyebrow">Our Team</span>
            <h2 className="leadership-title-main">Leadership</h2>
            <p className="leadership-subtitle">The partners who drive our firm's vision and success.</p>
          </motion.div>
          <div className="leadership-grid">
            {leadership.map((person, index) => (
              <motion.div 
                key={person.name}
                variants={itemVariants}
                className={`leadership-card`}
                ref={(el) => (cardsRef.current[index] = el)}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className="leadership-card-glow" />
                <motion.div 
                  className="leadership-avatar"
                  whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                >
                  <img src={person.image} alt={person.name} />
                </motion.div>
                <motion.h3 
                  className="leadership-name"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {person.name}
                </motion.h3>
                <p className="leadership-title-role">{person.title}</p>
                <span className="leadership-specialty">{person.specialty}</span>
                <span className="leadership-experience">{person.experience}</span>
                <motion.div 
                  className="self-drawing-line"
                  initial={{ width: 0 }}
                  animate={{ width: 40 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                />
                <motion.p 
                  className="leadership-quote"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  "The law is not a static monolith; it is a living lever that, 
                  when handled with precision, can move the world."
                </motion.p>
                <div className="leadership-corner leadership-corner--tl" />
                <div className="leadership-corner leadership-corner--br" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ============================================
           SECTION 8: IMPACT & LEGACY
        ============================================ */}
        <motion.div 
          className="impact-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="impact-title">Impact &amp; Legacy</motion.h2>
          <div className="impact-grid">
            <motion.div variants={itemVariants} className="impact-card glass-panel-elevated">
              <FaGavel className="impact-card-icon" />
              <h4>Constitutional Precedents</h4>
              <p>Influencing Supreme Court rulings on privacy and technology.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="impact-card glass-panel-elevated">
              <FaHandsHelping className="impact-card-icon" />
              <h4>Pro Bono Initiative</h4>
              <p>Allocating over {counters.proBono.toLocaleString()} annual hours to civil rights litigation.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="impact-card glass-panel-elevated">
              <FaAward className="impact-card-icon" />
              <h4>Industry Recognition</h4>
              <p>Consistently ranked among the top law firms globally.</p>
            </motion.div>
          </div>
        </motion.div>

        {/* ============================================
           SECTION 9: CTA
        ============================================ */}
        <motion.div 
          className="about-cta"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="cta-title">Secure Your Future</motion.h2>
          <motion.p variants={itemVariants} className="cta-subtitle">
            Partner with a firm that combines legal mastery with unwavering dedication.
          </motion.p>
          <motion.a 
            href="/contact" 
            className="cta-button"
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            Inquire Privately
            <FaArrowRight />
          </motion.a>
          <motion.p variants={itemVariants} className="cta-note">Strict Confidentiality Guaranteed</motion.p>
        </motion.div>

      </div>{/* /about-content-wrapper */}
    </section>
  );
};

export default About;