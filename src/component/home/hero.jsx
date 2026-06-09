import { useState, useEffect, useRef } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { motion, AnimatePresence } from 'framer-motion'
import './hero.css'

// ─── OPENING INTRO ──────────────────────────────────────
const IntroScreen = ({ onDone }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="intro-screen"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="intro-corner tl" />
        <div className="intro-corner tr" />
        <div className="intro-corner bl" />
        <div className="intro-corner br" />

        <div className="intro-logo-wrap">
          <motion.div
            className="intro-scale"
            initial={{ opacity: 0, scale: 0, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.7, type: 'spring', stiffness: 160 }}
          >
            ⚖️
          </motion.div>

          <motion.div
            className="intro-firm-name"
            initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.45, duration: 0.65, ease: 'easeOut' }}
          >
            Vanguard <span>Juris</span>
          </motion.div>

          <motion.div
            className="intro-tagline"
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            Excellence · Integrity · Legacy
          </motion.div>

          <motion.div
            className="intro-bar-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <motion.div
              className="intro-bar-fill"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 1.0, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              onAnimationComplete={onDone}
            />
          </motion.div>
        </div>

        <motion.div
          style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1.5, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1.5 }}
        />
      </motion.div>
    </AnimatePresence>
  )
}

// ─── PARTICLES ──────────────────────────────────────────
const Particles = ({ count = 18 }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 3 + 1}px`,
    duration: `${Math.random() * 12 + 8}s`,
    delay: `${Math.random() * 8}s`,
  }))
  return (
    <div className="hero-particles">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          left: p.left, width: p.size, height: p.size,
          animationDuration: p.duration, animationDelay: p.delay,
        }} />
      ))}
    </div>
  )
}

// ─── ENHANCED GLASS TEXT OVERLAY ─────────────────────────
const GlassTextOverlay = ({ slide, isVisible }) => {
  const overlayData = [
    { label: 'Practice Focus', title: 'Corporate & International Law', sub: 'Boardroom disputes to global M&A — handled with precision.' },
    { label: 'Track Record', title: 'Litigation Excellence', sub: 'Over $14B secured. We don\'t just argue — we win.' },
    { label: 'Estate Advisory', title: 'Generational Wealth Planning', sub: 'Structures built to outlast lifetimes, quietly and absolutely.' },
  ]
  const data = overlayData[slide] || overlayData[0]

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key={slide}
          className="glass-text-overlay-enhanced"
          initial={{ opacity: 0, x: 60, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="glass-overlay-shine-enhanced" />
          <div className="glass-overlay-line-enhanced" />
          <div className="glass-reflection-line" />

          <motion.div
            className="glass-overlay-label-enhanced"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <span className="label-dot" />
            {data.label}
          </motion.div>

          <motion.div
            className="glass-overlay-title-enhanced"
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.78, duration: 0.5 }}
          >
            {data.title.split(' ').map((word, i) =>
              i === 0 ? <em key={i}>{word} </em> : word + ' '
            )}
          </motion.div>

          <motion.p
            className="glass-overlay-sub-enhanced"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.88 }}
          >
            {data.sub}
          </motion.p>

          <motion.button
            className="glass-overlay-cta-enhanced"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.0, type: 'spring' }}
            whileHover={{ x: 5, gap: '0.8rem' }}
          >
            Learn More
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >→</motion.span>
          </motion.button>

          <div className="glass-bottom-accent" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── MAIN HERO ──────────────────────────────────────────
const Hero = () => {
  const [showIntro, setShowIntro] = useState(true)
  const [heroVisible, setHeroVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const cardRef = useRef(null)

  const slides = [
    {
      id: 0,
      titleLine1: 'Excellence in',
      titleGold: 'Legal Strategy',
      titleLine2: '& Counsel',
      description: 'Vanguard Juris provides sophisticated legal advocacy for corporate leaders and institutional partners worldwide. We navigate complexity with precision and unwavering integrity.',
      ctaPrimary: 'Schedule Consultation',
      ctaSecondary: 'Our Expertise',
      bgImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&q=80',
      cardIcon: '⚖️',
      cardTitle: 'Trusted Legal Partner',
      cardText: 'Recognized among the top 1% of law firms globally for exceptional client service.',
    },
    {
      id: 1,
      titleLine1: 'Unrivaled',
      titleGold: 'Legal Authority',
      titleLine2: 'Worldwide',
      description: 'Aggressive representation for complex disputes that define industries and legacies. Our partners have won over $14B for clients globally.',
      ctaPrimary: 'View Case Results',
      ctaSecondary: 'Meet Our Team',
      bgImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80',
      cardIcon: '🏛️',
      cardTitle: 'Global Litigation Leaders',
      cardText: 'Over $14B recovered for clients across 60+ jurisdictions worldwide.',
    },
    {
      id: 2,
      titleLine1: 'Preserving',
      titleGold: 'Generational Wealth',
      titleLine2: 'For Legacy',
      description: 'Bespoke legal structures for high-net-worth families seeking absolute discretion and security across generations.',
      ctaPrimary: 'Private Advisory',
      ctaSecondary: 'Contact Counsel',
      bgImage: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=1600&q=80',
      cardIcon: '🔐',
      cardTitle: 'Discreet & Bespoke',
      cardText: 'Absolute confidentiality and custom legal architecture for legacy families.',
    },
  ]

  const handleIntroDone = () => {
    setTimeout(() => {
      setShowIntro(false)
      setTimeout(() => setHeroVisible(true), 100)
    }, 300)
  }

  useEffect(() => {
    if (!heroVisible) return
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length)
    }, 7000)
    return () => clearInterval(interval)
  }, [heroVisible, slides.length])

  // 3D card tilt
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const handleMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const cx = rect.width / 2
      const cy = rect.height / 2
      const rotX = ((y - cy) / cy) * -8
      const rotY = ((x - cx) / cx) * 8
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px)`
      card.style.transition = 'transform 0.1s ease'
    }
    const handleLeave = () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
      card.style.transition = 'transform 0.6s cubic-bezier(0.23,1,0.32,1)'
    }
    card.addEventListener('mousemove', handleMove)
    card.addEventListener('mouseleave', handleLeave)
    return () => {
      card.removeEventListener('mousemove', handleMove)
      card.removeEventListener('mouseleave', handleLeave)
    }
  }, [heroVisible])

  // Animation Variants
  const bgVariants = {
    hidden: { scale: 1.18, filter: 'brightness(0.6) blur(4px)' },
    visible: { scale: 1.03, filter: 'brightness(1) blur(0px)', transition: { duration: 9, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: { scale: 1, filter: 'brightness(0.5) blur(6px)', transition: { duration: 0.7 } },
  }

  const titleLineVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -80, filter: 'blur(12px)' },
    visible: (i) => ({
      opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)',
      transition: { duration: 0.75, delay: 0.1 + i * 0.12, type: 'spring', stiffness: 90, damping: 14 }
    }),
    exit: (i) => ({
      opacity: 0, y: -40, rotateX: 60, filter: 'blur(8px)',
      transition: { duration: 0.35, delay: i * 0.05 }
    }),
  }

  const goldTitleVariants = {
    hidden: { opacity: 0, scale: 0.75, y: 40, filter: 'blur(14px)' },
    visible: {
      opacity: 1, scale: 1, y: 0, filter: 'blur(0px)',
      transition: { duration: 0.8, delay: 0.22, type: 'spring', stiffness: 110, damping: 12 }
    },
    exit: { opacity: 0, scale: 0.85, y: -30, filter: 'blur(10px)', transition: { duration: 0.35 } },
  }

  const goldLineVariants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: { scaleX: 1, opacity: 1, transition: { duration: 0.8, delay: 0.38, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit: { scaleX: 0, opacity: 0, transition: { duration: 0.3 } },
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 20, rotateX: -40 },
    visible: (i) => ({
      opacity: 1, y: 0, rotateX: 0,
      transition: { duration: 0.4, delay: 0.45 + i * 0.035, ease: 'easeOut' }
    }),
    exit: (i) => ({ opacity: 0, y: -12, transition: { duration: 0.2, delay: i * 0.015 } }),
  }

  const primaryButtonVariants = {
    hidden: { opacity: 0, y: 28, skewX: -8 },
    visible: {
      opacity: 1, y: 0, skewX: 0,
      transition: { duration: 0.55, delay: 0.6, type: 'spring', stiffness: 280 }
    },
    exit: { opacity: 0, y: -18, skewX: 8, transition: { duration: 0.25 } },
    hover: { scale: 1.06, y: -4, boxShadow: '0 14px 36px rgba(212,175,55,0.45)', transition: { duration: 0.2 } },
    tap: { scale: 0.96 },
  }

  const secondaryButtonVariants = {
    hidden: { opacity: 0, x: -36 },
    visible: {
      opacity: 1, x: 0,
      transition: { duration: 0.55, delay: 0.66, type: 'spring', stiffness: 280 }
    },
    exit: { opacity: 0, x: 36, transition: { duration: 0.25 } },
    hover: { scale: 1.06, y: -4, borderColor: '#D4AF37', backgroundColor: 'rgba(212,175,55,0.12)', transition: { duration: 0.2 } },
    tap: { scale: 0.96 },
  }

  const statVariants = {
    hidden: { opacity: 0, rotateX: -90, y: 32, filter: 'blur(6px)' },
    visible: (i) => ({
      opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)',
      transition: { delay: 0.72 + i * 0.09, duration: 0.55, type: 'spring', stiffness: 160 }
    }),
    exit: (i) => ({ opacity: 0, rotateX: 90, y: -20, transition: { duration: 0.22, delay: i * 0.04 } }),
  }

  const cardVariants = {
    hidden: { opacity: 0, rotateY: 80, x: 90, filter: 'blur(10px)' },
    visible: {
      opacity: 1, rotateY: 0, x: 0, filter: 'blur(0px)',
      transition: { duration: 0.8, delay: 0.3, type: 'spring', stiffness: 90, damping: 16 }
    },
    exit: { opacity: 0, rotateY: -60, x: -50, filter: 'blur(8px)', transition: { duration: 0.4 } },
  }

  const cardItemVariants = {
    hidden: { opacity: 0, x: -22, filter: 'blur(4px)' },
    visible: (i) => ({
      opacity: 1, x: 0, filter: 'blur(0px)',
      transition: { delay: 0.5 + i * 0.09, duration: 0.45, ease: 'easeOut' }
    }),
    exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
  }

  const iconVariants = {
    hidden: { opacity: 0, scale: 0, rotate: -30 },
    visible: {
      opacity: 1, scale: 1, rotate: 0,
      transition: { delay: 0.42, duration: 0.5, type: 'spring', stiffness: 260 }
    },
    exit: { opacity: 0, scale: 0, rotate: 30, transition: { duration: 0.2 } },
    float: { y: [0, -9, 0], rotate: [0, 3, 0, -3, 0], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } },
  }

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: (i) => ({
      opacity: 1, scale: 1, y: 0,
      transition: { delay: 0.85 + i * 0.07, duration: 0.35, type: 'spring' }
    }),
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  }

  const dotVariants = {
    active: {
      scale: 1.2, width: 40, backgroundColor: '#D4AF37',
      boxShadow: '0 0 14px rgba(212,175,55,0.65)',
      transition: { duration: 0.35, type: 'spring' }
    },
    inactive: {
      scale: 0.85, width: 8, backgroundColor: 'rgba(255,255,255,0.35)',
      transition: { duration: 0.3 }
    },
  }

  const slide = slides[currentSlide]
  const stats = [
    { number: '30+', label: 'Years of Excellence' },
    { number: '450+', label: 'Cases Won' },
    { number: '98%', label: 'Client Retention' },
  ]
  const badges = ['ISO Certified', 'ABA Member', 'Top Rated 2024']

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            style={{ position: 'fixed', inset: 0, zIndex: 9999 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <IntroScreen onDone={handleIntroDone} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {heroVisible && (
          <motion.section
            key="hero"
            className="hero-premium"
            initial={{ opacity: 0, scale: 0.97, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <AnimatePresence mode="wait">
              {slides.map((s, index) =>
                currentSlide === index && (
                  <motion.div
                    key={s.id}
                    className="hero-bg-premium"
                    style={{ backgroundImage: `url(${s.bgImage})` }}
                    variants={bgVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  />
                )
              )}
            </AnimatePresence>

            <div className="hero-overlay-premium" />

            <motion.div
              key={`glow-${currentSlide}`}
              className="hero-gold-glow-premium"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4 }}
            />

            <Particles count={20} />
            <GlassTextOverlay slide={currentSlide} isVisible={heroVisible} />

            <Container className="hero-container-premium">
              <AnimatePresence mode="wait">
                <motion.div key={currentSlide}>
                  <Row className="hero-row-premium align-items-center">
                    <Col lg={7} md={12} className="hero-left-premium">
                      <h1 className="hero-title-premium" style={{ transformStyle: 'preserve-3d' }}>
                        <motion.span className="hero-title-line" custom={0} variants={titleLineVariants} initial="hidden" animate="visible" exit="exit">
                          {slide.titleLine1}
                        </motion.span>
                        <motion.span className="hero-title-line" variants={goldTitleVariants} initial="hidden" animate="visible" exit="exit">
                          <span className="hero-title-gold-premium">{slide.titleGold}</span>
                        </motion.span>
                        <motion.span className="hero-title-line" custom={2} variants={titleLineVariants} initial="hidden" animate="visible" exit="exit">
                          {slide.titleLine2}
                        </motion.span>
                      </h1>

                      <motion.div
                        className="hero-gold-line-premium"
                        variants={goldLineVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      />

                      <motion.p className="hero-description-premium">
                        {slide.description.split(' ').map((word, i) => (
                          <motion.span
                            key={`${currentSlide}-w${i}`}
                            className="word-span"
                            custom={i}
                            variants={wordVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                          >
                            {word}
                          </motion.span>
                        ))}
                      </motion.p>

                      <div className="hero-buttons-premium">
                        <motion.button
                          className="hero-btn-primary-premium"
                          variants={primaryButtonVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          whileHover="hover"
                          whileTap="tap"
                        >
                          <span>{slide.ctaPrimary}</span>
                          <motion.span
                            className="btn-arrow-premium"
                            animate={{ x: [0, 6, 0] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                          >→</motion.span>
                        </motion.button>

                        <motion.button
                          className="hero-btn-secondary-premium"
                          variants={secondaryButtonVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          whileHover="hover"
                          whileTap="tap"
                        >
                          <span>{slide.ctaSecondary}</span>
                          <span className="btn-arrow-premium">→</span>
                        </motion.button>
                      </div>

                      <div className="hero-stats-premium">
                        {stats.map((stat, i) => (
                          <motion.div
                            key={`${currentSlide}-stat${i}`}
                            className="stat-item-premium"
                            custom={i}
                            variants={statVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                          >
                            <motion.span
                              className="stat-number-premium"
                              initial={{ opacity: 0, scale: 0.5, filter: 'blur(6px)' }}
                              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                              transition={{ delay: 0.78 + i * 0.09, type: 'spring', stiffness: 200 }}
                            >
                              {stat.number}
                            </motion.span>
                            <motion.span
                              className="stat-label-premium"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.85 + i * 0.09 }}
                            >
                              {stat.label}
                            </motion.span>
                          </motion.div>
                        ))}
                      </div>
                    </Col>

                    <Col lg={5} md={12} className="hero-right-premium">
                      <motion.div
                        ref={cardRef}
                        className="glass-card-premium"
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        style={{ transition: 'transform 0.15s ease' }}
                      >
                        <div className="card-gold-border-premium" />
                        <div className="card-corner-accent" />
                        <div className="card-corner-accent-bl" />

                        <motion.div
                          className="card-icon-premium"
                          variants={iconVariants}
                          initial="hidden"
                          animate={['visible', 'float']}
                          exit="exit"
                        >
                          {slide.cardIcon}
                        </motion.div>

                        <motion.h3 className="card-title-premium" custom={0} variants={cardItemVariants} initial="hidden" animate="visible" exit="exit">
                          {slide.cardTitle}
                        </motion.h3>

                        <motion.p className="card-text-premium">
                          {slide.cardText.split(' ').map((word, i) => (
                            <motion.span
                              key={`${currentSlide}-cw${i}`}
                              className="word-span"
                              custom={i + 1}
                              variants={cardItemVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                            >
                              {word}
                            </motion.span>
                          ))}
                        </motion.p>

                        <motion.div className="card-rating-premium" custom={3} variants={cardItemVariants} initial="hidden" animate="visible" exit="exit">
                          <motion.div
                            className="stars-premium"
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.75, type: 'spring', stiffness: 220 }}
                          >★★★★★</motion.div>
                          <motion.span
                            className="rating-text-premium"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.82 }}
                          >
                            5.0 · Verified Rating
                          </motion.span>
                        </motion.div>

                        <motion.div className="card-divider-premium" custom={4} variants={cardItemVariants} initial="hidden" animate="visible" exit="exit" />

                        <motion.div className="card-footer-premium" custom={5} variants={cardItemVariants} initial="hidden" animate="visible" exit="exit">
                          <div className="footer-item-premium">
                            <motion.span className="footer-number-premium" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, type: 'spring' }}>
                              500+
                            </motion.span>
                            <span className="footer-label-premium">Happy Clients</span>
                          </div>
                          <div className="footer-divider-premium" />
                          <div className="footer-item-premium">
                            <motion.span className="footer-number-premium" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.97, type: 'spring' }}>
                              12+
                            </motion.span>
                            <span className="footer-label-premium">Global Offices</span>
                          </div>
                        </motion.div>

                        <div className="trust-badges">
                          {badges.map((badge, i) => (
                            <motion.span
                              key={badge}
                              className="trust-badge"
                              custom={i}
                              variants={badgeVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                            >
                              {badge}
                            </motion.span>
                          ))}
                        </div>

                        <div className="card-shine-premium" />
                      </motion.div>
                    </Col>
                  </Row>
                </motion.div>
              </AnimatePresence>
            </Container>

            <div className="carousel-dots-premium">
              {slides.map((_, index) => (
                <motion.button
                  key={index}
                  className={`carousel-dot-premium ${currentSlide === index ? 'active' : ''}`}
                  variants={dotVariants}
                  animate={currentSlide === index ? 'active' : 'inactive'}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>

            <motion.div
              className="scroll-indicator-premium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
            >
              <motion.span
                className="scroll-text-premium"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                SCROLL
              </motion.span>
              <div className="scroll-line-premium" />
              <motion.div
                className="scroll-dot-premium"
                animate={{ y: [0, 18, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  )
}

export default Hero