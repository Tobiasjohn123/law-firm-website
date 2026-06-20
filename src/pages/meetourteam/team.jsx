import { useState, useEffect, useRef } from 'react';
import { Container } from 'react-bootstrap';
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  FaLinkedinIn, 
  FaTwitter, 
  FaEnvelope, 
  FaArrowRight,
  FaSearch,
  FaTimes,
  FaPhoneAlt,
  FaAward,
  FaHandshake,
  FaGavel,
  FaShieldAlt,
  FaBalanceScale
} from 'react-icons/fa';
import { supabase } from '../../lib/supabase';
import './team.css';

const Attorneys = () => {
  const navigate = useNavigate();
  const [attorneys, setAttorneys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedAttorney, setSelectedAttorney] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  // ─── FETCH ATTORNEYS ───
  useEffect(() => {
    const fetchAttorneys = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('attorneys')
          .select('*')
          .order('order_index', { ascending: true });

        if (error) {
          console.error('❌ Supabase error:', error);
          setAttorneys([]);
        } else {
          setAttorneys(data || []);
        }
      } catch (err) {
        console.error('❌ Catch error:', err);
        setAttorneys([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAttorneys();
  }, []);

  // ─── FILTERS ───
  const allPracticeAreas = attorneys.flatMap(a => a.practice_areas || []);
  const uniquePracticeAreas = ['All', ...new Set(allPracticeAreas)];

  const filteredAttorneys = attorneys.filter(attorney => {
    const matchesSearch = attorney.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          attorney.title?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All' || (attorney.practice_areas || []).includes(activeFilter);
    return matchesSearch && matchesFilter;
  });

  // ─── STATS ───
  const totalAttorneys = attorneys.length;
  const totalExperience = attorneys.reduce((sum, a) => sum + (a.experience_years || 0), 0);

  // ─── OPEN MODAL ───
  const openModal = (attorney) => {
    setSelectedAttorney(attorney);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // ─── CLOSE MODAL ───
  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = '';
    setTimeout(() => setSelectedAttorney(null), 300);
  };

  // ─── SCHEDULE CONSULTATION — PASSES ATTORNEY NAME ───
  const handleConsultation = () => {
    if (selectedAttorney) {
      navigate(`/contact?attorney=${encodeURIComponent(selectedAttorney.name)}`);
    } else {
      navigate('/contact');
    }
  };

  // ─── ICON MAP ───
  const getPracticeIcon = (area) => {
    const lower = area?.toLowerCase() || '';
    if (lower.includes('litigation') || lower.includes('dispute')) return <FaGavel />;
    if (lower.includes('corporate') || lower.includes('merger') || lower.includes('acquisition')) return <FaHandshake />;
    if (lower.includes('regulatory') || lower.includes('compliance')) return <FaBalanceScale />;
    if (lower.includes('ip') || lower.includes('patent') || lower.includes('intellectual') || lower.includes('protection')) return <FaShieldAlt />;
    return <FaAward />;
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

  const statVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        delay: 0.3 + i * 0.1, 
        duration: 0.5, 
        type: 'spring', 
        stiffness: 200 
      },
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: i * 0.08, 
        duration: 0.5, 
        ease: [0.23, 1, 0.32, 1] 
      },
    }),
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] },
    },
    exit: { 
      opacity: 0, 
      scale: 0.96, 
      y: 30,
      transition: { duration: 0.3 },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
  };

  // Count up animation for modal stats
  const [counts, setCounts] = useState({ experience: 0, success: 0, recovery: 0 });

  useEffect(() => {
    if (modalOpen && selectedAttorney) {
      const exp = selectedAttorney.experience_years || 0;
      const success = 95;
      const recovery = 1.2;
      
      let expCurrent = 0;
      let successCurrent = 0;
      let recoveryCurrent = 0;
      
      const expInterval = setInterval(() => {
        expCurrent += Math.ceil(exp / 30);
        if (expCurrent >= exp) {
          expCurrent = exp;
          clearInterval(expInterval);
        }
        setCounts(prev => ({ ...prev, experience: expCurrent }));
      }, 30);
      
      const successInterval = setInterval(() => {
        successCurrent += Math.ceil(success / 30);
        if (successCurrent >= success) {
          successCurrent = success;
          clearInterval(successInterval);
        }
        setCounts(prev => ({ ...prev, success: successCurrent }));
      }, 30);
      
      const recoveryInterval = setInterval(() => {
        recoveryCurrent += 0.04;
        if (recoveryCurrent >= recovery) {
          recoveryCurrent = recovery;
          clearInterval(recoveryInterval);
        }
        setCounts(prev => ({ ...prev, recovery: parseFloat(recoveryCurrent.toFixed(1)) }));
      }, 30);
      
      return () => {
        clearInterval(expInterval);
        clearInterval(successInterval);
        clearInterval(recoveryInterval);
      };
    }
  }, [modalOpen, selectedAttorney]);

  return (
    <section className="attorneys-page" ref={sectionRef}>
      {/* ─── BACKGROUND LAYERS ─── */}
      <div className="at-bg-base"></div>
      <div className="at-bg-gradient"></div>
      <div className="at-bg-gold-glow"></div>
      <div className="at-bg-grid"></div>

      {/* ─── FLOATING PARTICLES ─── */}
      <div className="at-particles">
        {[...Array(25)].map((_, i) => (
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
      <div className="at-hero-container">
        <motion.div 
          className="at-hero-image"
          variants={fadeIn}
          initial="hidden"
          animate={controls}
        >
          <img 
            src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&q=80" 
            alt="Legal Excellence"
            className="at-hero-img"
          />
          <div className="at-hero-overlay"></div>
        </motion.div>

        <Container className="at-hero-content">
          <motion.div
            className="at-hero-text"
            initial="hidden"
            animate={controls}
            variants={staggerContainer}
          >
            
            
            <motion.h1 variants={fadeUp} className="at-hero-title">
              Unrivaled <span className="at-hero-gold">Expertise</span>
            </motion.h1>
            
            <motion.div variants={goldLineVariants} className="at-gold-line" />
            
            <motion.p variants={fadeUp} className="at-hero-subtitle">
              Our partners are recognized as the vanguard of high-stakes litigation, bringing decades of institutional knowledge to every complex corporate and private matter.
            </motion.p>

            <motion.button 
              variants={fadeUp}
              className="at-hero-btn"
              onClick={handleConsultation}
            >
              Schedule a Consultation
              <FaArrowRight />
            </motion.button>
          </motion.div>
        </Container>
      </div>

      {/* ─── STATS SECTION ─── */}
      <motion.div
        className="at-stats"
        initial="hidden"
        animate={controls}
        variants={staggerContainer}
      >
        <div className="at-stats-grid">
          <motion.div custom={0} variants={statVariants} className="at-stat">
            <span className="at-stat-number">${(totalAttorneys * 50).toFixed(0)}M+</span>
            <span className="at-stat-label">Recovered for Clients</span>
          </motion.div>
          <motion.div custom={1} variants={statVariants} className="at-stat">
            <span className="at-stat-number">{totalExperience}+</span>
            <span className="at-stat-label">Years of Excellence</span>
          </motion.div>
          <motion.div custom={2} variants={statVariants} className="at-stat">
            <span className="at-stat-number">{totalAttorneys}</span>
            <span className="at-stat-label">Practice Groups</span>
          </motion.div>
          <motion.div custom={3} variants={statVariants} className="at-stat">
            <span className="at-stat-number">98%</span>
            <span className="at-stat-label">Settlement Efficiency</span>
          </motion.div>
        </div>
      </motion.div>

      {/* ─── SEARCH & FILTER ─── */}
      <Container className="at-container">
        <div className="at-search-section">
          <div className="at-search-bar">
            <FaSearch className="at-search-icon" />
            <input 
              type="text" 
              placeholder="Search by name or practice area..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="at-search-input"
            />
          </div>
          <div className="at-filters">
            {uniquePracticeAreas.map((area, i) => (
              <motion.button
                key={area}
                custom={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`at-filter-pill ${activeFilter === area ? 'active' : ''}`}
                onClick={() => setActiveFilter(area)}
              >
                {area}
              </motion.button>
            ))}
          </div>
        </div>

        {/* ─── ATTORNEY GRID ─── */}
        {loading ? (
          <div className="at-loading">
            <div className="at-spinner"></div>
            <p>Loading attorneys...</p>
          </div>
        ) : filteredAttorneys.length === 0 ? (
          <div className="at-empty">
            <p>No attorneys found for this search.</p>
          </div>
        ) : (
          <div className="at-grid">
            {filteredAttorneys.map((attorney, index) => (
              <motion.div
                key={attorney.id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                className="at-card-wrapper"
              >
                <div className="at-card">
                  <div className="at-card-image">
                    <img 
                      src={attorney.image_url || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80'} 
                      alt={attorney.name}
                    />
                    <div className="at-card-image-overlay">
                      <h3 className="at-card-name">{attorney.name}</h3>
                      <p className="at-card-title">{attorney.title}</p>
                    </div>
                  </div>
                  <div className="at-card-content">
                    <div className="at-card-tags">
                      {(attorney.practice_areas || []).slice(0, 2).map((area, i) => (
                        <span key={i} className="at-card-tag">{area}</span>
                      ))}
                    </div>
                    <p className="at-card-bio">{attorney.bio}</p>
                    <div className="at-card-footer">
                      <div className="at-card-social">
                        {attorney.linkedin && attorney.linkedin !== '#' && (
                          <a href={attorney.linkedin} target="_blank" rel="noopener noreferrer">
                            <FaLinkedinIn />
                          </a>
                        )}
                        {attorney.twitter && attorney.twitter !== '#' && (
                          <a href={attorney.twitter} target="_blank" rel="noopener noreferrer">
                            <FaTwitter />
                          </a>
                        )}
                        {attorney.email && (
                          <a href={`mailto:${attorney.email}`}>
                            <FaEnvelope />
                          </a>
                        )}
                      </div>
                      <button 
                        className="at-card-profile" 
                        onClick={() => openModal(attorney)}
                      >
                        View Profile <FaArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </Container>

      {/* ─── MODAL ─── */}
      <AnimatePresence>
        {modalOpen && selectedAttorney && (
          <>
            {/* Background Blur Overlay */}
            <motion.div
              className="at-modal-overlay"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={closeModal}
            />

            {/* Modal */}
            <motion.div
              className="at-modal"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Close Button */}
              <button className="at-modal-close" onClick={closeModal}>
                <FaTimes />
              </button>

              <div className="at-modal-content">
                {/* ─── LEFT: IMAGE ─── */}
                <div className="at-modal-image">
                  <img 
                    src={selectedAttorney.image_url || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80'} 
                    alt={selectedAttorney.name}
                  />
                  <div className="at-modal-image-overlay"></div>
                  <div className="at-modal-image-badge">
                    <h2 className="at-modal-image-name">{selectedAttorney.name}</h2>
                    <p className="at-modal-image-title">{selectedAttorney.title}</p>
                  </div>
                </div>

                {/* ─── RIGHT: CONTENT ─── */}
                <div className="at-modal-info">
                  {/* Stats Row */}
                  <div className="at-modal-stats">
                    <div className="at-modal-stat">
                      <span className="at-modal-stat-number">
                        {counts.experience || selectedAttorney.experience_years || 0}+
                      </span>
                      <span className="at-modal-stat-label">Years Experience</span>
                    </div>
                    <div className="at-modal-stat-divider"></div>
                    <div className="at-modal-stat">
                      <span className="at-modal-stat-number">
                        {counts.success || 95}%
                      </span>
                      <span className="at-modal-stat-label">Success Rate</span>
                    </div>
                    <div className="at-modal-stat-divider"></div>
                    <div className="at-modal-stat">
                      <span className="at-modal-stat-number">
                        ${counts.recovery || 1.2}B
                      </span>
                      <span className="at-modal-stat-label">Client Recoveries</span>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="at-modal-bio-section">
                    <h3 className="at-modal-section-title">Professional Profile</h3>
                    <p className="at-modal-bio-text">
                      {selectedAttorney.bio || 'A distinguished legal professional with exceptional expertise in their field.'}
                    </p>
                  </div>

                  {/* Practice Areas */}
                  <div className="at-modal-practice-section">
                    <h3 className="at-modal-section-title">Key Expertise</h3>
                    <div className="at-modal-practice-grid">
                      {(selectedAttorney.practice_areas || []).map((area, i) => (
                        <div key={i} className="at-modal-practice-item">
                          {getPracticeIcon(area)}
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer: Social + CTA */}
                  <div className="at-modal-footer">
                    <div className="at-modal-social">
                      {selectedAttorney.email && (
                        <a href={`mailto:${selectedAttorney.email}`} className="at-modal-social-link">
                          <FaEnvelope />
                        </a>
                      )}
                      {selectedAttorney.linkedin && selectedAttorney.linkedin !== '#' && (
                        <a href={selectedAttorney.linkedin} target="_blank" rel="noopener noreferrer" className="at-modal-social-link">
                          <FaLinkedinIn />
                        </a>
                      )}
                      {selectedAttorney.twitter && selectedAttorney.twitter !== '#' && (
                        <a href={selectedAttorney.twitter} target="_blank" rel="noopener noreferrer" className="at-modal-social-link">
                          <FaTwitter />
                        </a>
                      )}
                      <a href={`tel:+12125550199`} className="at-modal-social-link">
                        <FaPhoneAlt />
                      </a>
                    </div>
                    <button className="at-modal-cta" onClick={handleConsultation}>
                      Schedule Consultation <FaArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Attorneys;