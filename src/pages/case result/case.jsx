import { useState, useEffect, useRef } from 'react';
import { Container } from 'react-bootstrap';
import { motion, useInView, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaGavel, FaBriefcase, FaShieldAlt, FaBuilding } from 'react-icons/fa';
import { supabase } from '../../lib/supabase';
import './case.css';

const CaseResults = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();
  
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  useEffect(() => {
    const fetchCases = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('case_results')
          .select('*')
          .order('year', { ascending: false });

        if (error) {
          console.error('Supabase error:', error);
          setCases([]);
        } else {
          setCases(data || []);
        }
      } catch (err) {
        console.error('Error fetching cases:', err);
        setCases([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, []);

  const filteredCases = activeFilter === 'All'
    ? cases
    : cases.filter(c => c.case_type === activeFilter);

  const caseTypes = ['All', ...new Set(cases.map(c => c.case_type))];

  const totalCases = cases.length;

  const totalAmount = cases.reduce((sum, c) => {
    let num = 0;
    if (c.amount) {
      const cleanAmount = String(c.amount).replace(/[$,]/g, '').trim();
      num = parseFloat(cleanAmount) || 0;
    }
    return sum + num;
  }, 0);

  const successRate = cases.length > 0
    ? Math.round((cases.filter(c => {
        const outcome = c.outcome?.toLowerCase() || '';
        return outcome.includes('won') || outcome.includes('settlement') || outcome.includes('closed') || outcome.includes('verdict');
      }).length / cases.length) * 100)
    : 0;

  const getIcon = (type) => {
    const typeLower = type?.toLowerCase() || '';
    if (typeLower.includes('litigation') || typeLower.includes('dispute')) return FaGavel;
    if (typeLower.includes('real estate') || typeLower.includes('property')) return FaBuilding;
    if (typeLower.includes('ip') || typeLower.includes('patent') || typeLower.includes('intellectual')) return FaShieldAlt;
    return FaBriefcase;
  };

  const formatAmount = (amount) => {
    if (!amount) return 'Confidential';
    const num = parseFloat(String(amount).replace(/[$,]/g, '').trim());
    if (isNaN(num)) return amount;
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
    return `$${num.toLocaleString()}`;
  };

  const handleConsultationClick = () => {
    navigate('/contact');
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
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
        damping: 18,
      },
    }),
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
        stiffness: 200,
      },
    }),
  };

  const filterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.05, duration: 0.4 },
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

  return (
    <section className="case-results-premium" ref={sectionRef}>
      <div className="cr-bg-base"></div>
      <div className="cr-bg-gradient"></div>
      <div className="cr-bg-gold-glow"></div>
      <div className="cr-bg-grid"></div>

      <div className="cr-particles">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              animationDelay: `${i * 0.6}s`,
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
              width: `${(i % 4) + 1}px`,
              height: `${(i % 4) + 1}px`,
              animationDuration: `${(i % 15) + 10}s`,
            }}
          />
        ))}
      </div>

      <Container style={{ position: 'relative', zIndex: 10 }}>
        {/* HEADER */}
        <motion.div
          className="cr-header"
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
        >
          <motion.h1 variants={fadeUp} className="cr-title">
            Preeminent <span className="cr-title-gold">Results</span>
          </motion.h1>
          <motion.div variants={goldLineVariants} className="cr-gold-line" />
          <motion.p variants={fadeUp} className="cr-subtitle">
            A track record of excellence across complex commercial disputes and high-stakes transactions.
          </motion.p>
        </motion.div>

        {/* STATS */}
        <motion.div
          className="cr-stats"
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
        >
          <motion.div custom={0} variants={statVariants} className="cr-stat-card">
            <span className="cr-stat-number">{totalCases}+</span>
            <span className="cr-stat-label">Cases Won</span>
          </motion.div>
          <div className="cr-stat-divider"></div>
          <motion.div custom={1} variants={statVariants} className="cr-stat-card">
            <span className="cr-stat-number">${(totalAmount / 1000000).toFixed(1)}M+</span>
            <span className="cr-stat-label">Recovered</span>
          </motion.div>
          <div className="cr-stat-divider"></div>
          <motion.div custom={2} variants={statVariants} className="cr-stat-card">
            <span className="cr-stat-number">{successRate}%</span>
            <span className="cr-stat-label">Success Rate</span>
          </motion.div>
        </motion.div>

        {/* FILTERS */}
        <motion.div
          className="cr-filters"
          key={caseTypes.join(',')}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {caseTypes.map((type, i) => (
            <motion.button
              key={type}
              custom={i}
              variants={filterVariants}
              className={`cr-filter-pill ${activeFilter === type ? 'active' : ''}`}
              onClick={() => setActiveFilter(type)}
            >
              {type}
            </motion.button>
          ))}
        </motion.div>

        {/* CARDS */}
        {loading ? (
          <div className="cr-loading">
            <div className="cr-spinner"></div>
            <p>Loading case results...</p>
          </div>
        ) : filteredCases.length === 0 ? (
          <div className="cr-empty">
            <p>No cases found for this category.</p>
          </div>
        ) : (
          <motion.div
            className="cr-grid"
            key={activeFilter}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {filteredCases.map((caseItem, index) => {
              const IconComponent = getIcon(caseItem.case_type);
              return (
                <motion.article
                  key={caseItem.id || index}
                  custom={index}
                  variants={cardVariants}
                  className="cr-case-card"
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.2 },
                  }}
                >
                  <div className="cr-card-gold-top"></div>
                  <div className="cr-card-glass-overlay"></div>
                  <div className="cr-card-corner-tr"></div>
                  <div className="cr-card-corner-bl"></div>

                  <div className="cr-card-header">
                    <div className="cr-card-type">
                      <IconComponent />
                      <span>{caseItem.case_type || 'General'}</span>
                    </div>
                    <span className="cr-card-year">{caseItem.year}</span>
                  </div>

                  <h3 className="cr-card-title">{caseItem.title}</h3>
                  <p className="cr-card-description">{caseItem.description}</p>

                  <div className="cr-card-footer">
                    <div className="cr-card-amount">
                      <span className="cr-amount-label">Amount</span>
                      <span className="cr-amount-value">{formatAmount(caseItem.amount)}</span>
                    </div>
                    <div className="cr-card-outcome">
                      <span className="cr-outcome-label">Outcome</span>
                      <span className="cr-outcome-value">{caseItem.outcome}</span>
                    </div>
                  </div>

                  <div className="cr-card-shine"></div>
                </motion.article>
              );
            })}
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          className="cr-cta"
          initial="hidden"
          animate={controls}
          variants={fadeUp}
          transition={{ delay: 0.6 }}
        >
          <h2 className="cr-cta-title">Discuss Your Case</h2>
          <p className="cr-cta-text">Elite representation begins with a conversation. Contact our partners today.</p>
          <button className="cr-cta-btn" onClick={handleConsultationClick}>
            <span>Schedule Consultation</span>
            <FaArrowRight />
          </button>
        </motion.div>
      </Container>
    </section>
  );
};

export default CaseResults;