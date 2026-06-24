import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  FaStar, 
  FaQuoteLeft, 
  FaQuoteRight, 
  FaArrowRight, 
  FaChevronDown,
  FaUserCircle,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaBuilding,
  FaGlobeAmericas,
  FaAward,
  FaShieldAlt,
  FaCheckCircle
} from 'react-icons/fa';
import '../testimonial/testimonial.css';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  // Scroll animations
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.6]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.98]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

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

  const testimonialsData = [
    {
      id: 1,
      name: 'Victoria Chen',
      role: 'General Counsel, GlobalTech Industries',
      company: 'GlobalTech Industries',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
      text: 'Vanguard Juris didn\'t just defend our position; they anticipated every move of opposing counsel and built an impenetrable case. Their strategic insight saved our company over $500 million in potential liability.',
      rating: 5,
      date: 'March 2024',
      linkedin: '#',
      twitter: '#'
    },
    {
      id: 2,
      name: 'Michael Harrington',
      role: 'CEO, Harrington Global Partners',
      company: 'Harrington Global Partners',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
      text: 'The caliber of legal expertise at Vanguard Juris is unmatched. They successfully navigated a complex cross-border arbitration that seemed unwinnable. Their team became an indispensable strategic partner for our firm.',
      rating: 5,
      date: 'January 2024',
      linkedin: '#',
      twitter: '#'
    },
    {
      id: 3,
      name: 'Sarah Wellington',
      role: 'Executive Director, Wellington Foundation',
      company: 'Wellington Foundation',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
      text: 'Vanguard Juris demonstrated unparalleled commitment to our mission. Their pro bono work helped us secure a landmark ruling that protects vulnerable communities. They are more than lawyers; they are advocates for justice.',
      rating: 5,
      date: 'December 2023',
      linkedin: '#',
      twitter: '#'
    },
    {
      id: 4,
      name: 'Jonathan Reeves',
      role: 'Managing Director, Reeves Capital',
      company: 'Reeves Capital',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
      text: 'When facing regulatory scrutiny across three jurisdictions, Vanguard Juris was our anchor. Their deep understanding of international compliance saved our operations and preserved our reputation.',
      rating: 5,
      date: 'November 2023',
      linkedin: '#',
      twitter: '#'
    },
    {
      id: 5,
      name: 'Emily Patterson',
      role: 'Senior Partner, Patterson & Associates',
      company: 'Patterson & Associates',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80',
      text: 'The team at Vanguard Juris approaches every case with a level of precision and dedication I\'ve rarely seen. They don\'t just work for you; they fight for you. Their reputation is well-earned and well-deserved.',
      rating: 5,
      date: 'October 2023',
      linkedin: '#',
      twitter: '#'
    },
    {
      id: 6,
      name: 'Robert Tanaka',
      role: 'President, Tanaka Technologies',
      company: 'Tanaka Technologies',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80',
      text: 'Vanguard Juris was instrumental in protecting our intellectual property portfolio across 15 countries. Their strategic approach and global reach made all the difference in a high-stakes patent dispute.',
      rating: 5,
      date: 'August 2023',
      linkedin: '#',
      twitter: '#'
    }
  ];

  const stats = [
    { number: '98%', label: 'Success Rate', icon: FaCheckCircle },
    { number: '500+', label: 'Cases Won', icon: FaAward },
    { number: '12', label: 'Global Attorneys', icon: FaUserCircle },
    { number: '3', label: 'Office Locations', icon: FaGlobeAmericas }
  ];

  const renderStars = (rating) => {
    return (
      <div className="testi-stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? 'star-filled' : 'star-empty'}>
            <FaStar />
          </span>
        ))}
      </div>
    );
  };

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

  const heroWords = "Voices of Excellence".split(' ');

  return (
    <section className="testimonials-section" id="testimonials" ref={sectionRef}>
      {/* ============================================
         HERO SECTION WITH FULL BACKGROUND
      ============================================ */}
      <motion.div 
        className="testimonials-hero-wrapper"
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        {/* Hero Background Layer */}
        <div className="testimonials-hero-background">
          <div className="testimonials-hero-background-image">
            <div className="testimonials-hero-overlay-gradient" />
            <div className="testimonials-hero-overlay-dark" />
          </div>
          <div className="testimonials-hero-ambient-glow" />
        </div>

        {/* Floating particles */}
        <div className="testimonials-hero-particles">
          <div className="testi-particle testi-particle-1" />
          <div className="testi-particle testi-particle-2" />
          <div className="testi-particle testi-particle-3" />
          <div className="testi-particle testi-particle-4" />
          <div className="testi-particle testi-particle-5" />
          <div className="testi-particle testi-particle-6" />
        </div>

        {/* Hero Content */}
        <div className="testimonials-hero">
           

          <motion.h1 
            className="testimonials-hero-title"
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
            className="testimonials-hero-divider"
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 0.8, duration: 1.5 }}
          />

          <motion.p 
            className="testimonials-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            What our clients say about their experience working with Vanguard Juris.
          </motion.p>

          <motion.div 
            className="testimonials-hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="testi-hero-stat">
                <div className="testi-hero-stat-icon">
                  <stat.icon />
                </div>
                <div className="testi-hero-stat-content">
                  <span>{stat.number}</span>
                  <label>{stat.label}</label>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div 
            className="testimonials-scroll-indicator"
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
      <div className="testimonials-content-wrapper">

        {/* ============================================
           SECTION: FEATURED TESTIMONIAL (Large Card)
        ============================================ */}
        <motion.div 
          className="featured-testimonial-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="featured-testimonial-header">
            
            <h2 className="featured-title">What Our Clients Say</h2>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={activeIndex}
              className="featured-testimonial-card glass-panel-elevated"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="featured-card-glow" />
              
              <div className="featured-card-header">
                <div className="featured-card-avatar">
                  <img 
                    src={testimonialsData[activeIndex].image} 
                    alt={testimonialsData[activeIndex].name} 
                  />
                </div>
                <div className="featured-card-info">
                  <h3>{testimonialsData[activeIndex].name}</h3>
                  <p>{testimonialsData[activeIndex].role}</p>
                  <span className="featured-card-company">
                    <FaBuilding /> {testimonialsData[activeIndex].company}
                  </span>
                </div>
                <div className="featured-card-rating">
                  {renderStars(testimonialsData[activeIndex].rating)}
                  <span className="featured-card-date">{testimonialsData[activeIndex].date}</span>
                </div>
              </div>

              <div className="featured-card-quote">
                <FaQuoteLeft className="quote-icon quote-icon--left" />
                <p>{testimonialsData[activeIndex].text}</p>
                <FaQuoteRight className="quote-icon quote-icon--right" />
              </div>

              <div className="featured-card-social">
                <a href={testimonialsData[activeIndex].linkedin} className="social-link">
                  <FaLinkedin />
                </a>
                <a href={testimonialsData[activeIndex].twitter} className="social-link">
                  <FaTwitter />
                </a>
                <a href="#" className="social-link">
                  <FaEnvelope />
                </a>
              </div>

              <div className="featured-card-dots">
                {testimonialsData.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ============================================
           SECTION: TESTIMONIALS GRID
        ============================================ */}
        <motion.div 
          className="testimonials-grid-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="testimonials-grid-title">
            More Client Stories
          </motion.h2>
          <div className="testimonials-grid">
            {testimonialsData.slice(1, 4).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                className="testimonial-grid-card glass-panel"
                ref={(el) => (cardsRef.current[index] = el)}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className="grid-card-glow" />
                <div className="grid-card-stars">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="grid-card-text">"{testimonial.text.substring(0, 120)}..."</p>
                <div className="grid-card-user">
                  <div className="grid-card-avatar">
                    <img src={testimonial.image} alt={testimonial.name} />
                  </div>
                  <div className="grid-card-user-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
                <div className="grid-card-corner grid-card-corner--tl" />
                <div className="grid-card-corner grid-card-corner--br" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ============================================
           SECTION: CTA
        ============================================ */}
        <motion.div 
          className="testimonials-cta"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="testimonials-cta-title">
            Ready to Experience the Vanguard Difference?
          </motion.h2>
          <motion.p variants={itemVariants} className="testimonials-cta-subtitle">
            Join our roster of satisfied clients. Schedule a confidential consultation today.
          </motion.p>
          <motion.a 
            href="/contact" 
            className="testimonials-cta-button"
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            Schedule Consultation
            <FaArrowRight />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;