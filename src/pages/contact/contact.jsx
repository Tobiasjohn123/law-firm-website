import { useState, useRef, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaArrowRight,
  FaRegCheckCircle,
  FaBuilding,
  FaGlobeAmericas
} from 'react-icons/fa';
import { supabase } from '../../lib/supabase';
import '../contact/contact.css';

const Contact = () => {
  const location = useLocation();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    caseType: '',
    opposingParty: '',
    budgetPreference: 'contingency',
    heardFrom: '',
    message: '',
    acceptedDisclaimer: false,
  });
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  // ─── READ ATTORNEY FROM URL ───
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const attorney = params.get('attorney');
    if (attorney) {
      setFormData(prev => ({
        ...prev,
        message: `I would like to schedule a consultation with ${attorney}.`,
      }));
    }
  }, [location.search]);

  const caseTypes = [
    { value: 'corporate-securities', label: 'Corporate & Securities' },
    { value: 'litigation-arbitration', label: 'Litigation & Arbitration' },
    { value: 'intellectual-property', label: 'Intellectual Property' },
    { value: 'private-wealth', label: 'Private Wealth' },
    { value: 'real-estate-infrastructure', label: 'Real Estate & Infrastructure' },
    { value: 'tax-regulatory', label: 'Tax & Regulatory' },
  ];

  const heardFromOptions = [
    { value: 'google', label: 'Google Search' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'referral-colleague', label: 'Referral from colleague' },
    { value: 'previous-client', label: 'Previous client' },
    { value: 'social-media', label: 'Social Media' },
    { value: 'other', label: 'Other' },
  ];

  const budgetOptions = [
    { value: 'contingency', label: 'Contingency Fee' },
    { value: 'hourly', label: 'Hourly Rate' },
    { value: 'fixed', label: 'Fixed Fee' },
    { value: 'pro-bono', label: 'Pro Bono Inquiry' },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    if (!formData.email.trim()) errors.email = 'Email address is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Please enter a valid email address';
    if (!formData.message.trim()) errors.message = 'Please describe your legal matter';
    if (!formData.acceptedDisclaimer) errors.acceptedDisclaimer = 'You must acknowledge the disclaimer to proceed';
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setLoading(true);
    setSubmitError('');

    try {
      const { error: supabaseError } = await supabase
        .from('contact_messages')
        .insert([{
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone || null,
          practice_area: formData.caseType || null,
          opposing_party: formData.opposingParty || null,
          budget_preference: formData.budgetPreference,
          heard_from: formData.heardFrom || null,
          message: formData.message,
          accepted_disclaimer: formData.acceptedDisclaimer,
          status: 'new',
        }]);

      if (supabaseError) throw supabaseError;
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Unable to send message. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      caseType: '',
      opposingParty: '',
      budgetPreference: 'contingency',
      heardFrom: '',
      message: '',
      acceptedDisclaimer: false,
    });
    setFieldErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.1 },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.15 },
    },
  };

  return (
    <section className="contact-premium" ref={sectionRef}>
      {/* Background */}
      <div className="contact-bg-glow"></div>

      <Container>
        {/* Header */}
        <motion.div
          className="contact-header"
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
        >
          <motion.h1 variants={fadeUp} className="contact-title">
            Confidential <span className="contact-title-gold">Case Intake</span>
          </motion.h1>
          <motion.div variants={fadeUp} className="contact-gold-line"></motion.div>
          <motion.p variants={fadeUp} className="contact-subtitle">
            A confidential first step toward counsel. Every submission is reviewed
            directly by a partner before any conflict check is performed.
          </motion.p>
        </motion.div>

        {/* Main Grid */}
        <Row className="contact-grid">
          {/* Left Column - Contact Info */}
          <Col lg={5} md={12} className="contact-left-col">
            <motion.div
              className="contact-left-content"
              initial="hidden"
              animate={controls}
              variants={staggerContainer}
            >
              {/* Phone Card */}
              <motion.div variants={fadeLeft} className="info-card phone-card">
                <div className="info-card-icon">
                  <FaPhoneAlt />
                </div>
                <div className="info-card-content">
                  <span className="info-card-label">Immediate Assistance</span>
                  <a href="tel:+12125550199" className="info-card-phone">+1 (212) 555-0199</a>
                  <p>Available 24/7 for urgent legal matters</p>
                </div>
              </motion.div>

              {/* Email Card */}
              <motion.div variants={fadeLeft} className="info-card">
                <div className="info-card-icon">
                  <FaEnvelope />
                </div>
                <div className="info-card-content">
                  <span className="info-card-label">Email Us</span>
                  <a href="mailto:counsel@vanguardjuris.com" className="info-card-email">counsel@vanguardjuris.com</a>
                  <p>We respond within 24 hours</p>
                </div>
              </motion.div>

              {/* Office Locations */}
              <motion.div variants={fadeLeft} className="info-card">
                <div className="info-card-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="info-card-content">
                  <span className="info-card-label">New York Headquarters</span>
                  <p className="info-card-address">One World Trade Center, New York, NY 10007</p>
                  <div className="info-card-offices">
                    <span className="office-tag"><FaBuilding /> London</span>
                    <span className="office-tag"><FaGlobeAmericas /> Singapore</span>
                    <span className="office-tag"><FaBuilding /> Dubai</span>
                  </div>
                </div>
              </motion.div>

              {/* Response Promise */}
              <motion.div variants={fadeLeft} className="response-card">
                <div className="response-icon">
                  <FaClock />
                </div>
                <div className="response-content">
                  <span className="response-label">Response Commitment</span>
                  <p className="response-text">We respond to every inquiry within <strong>3 business days</strong>. For urgent matters, call us immediately.</p>
                </div>
              </motion.div>
            </motion.div>
          </Col>

          {/* Right Column - Form */}
          <Col lg={7} md={12} className="contact-right-col">
            <motion.div
              className="contact-form-wrapper"
              initial="hidden"
              animate={controls}
              variants={fadeRight}
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="contact-form"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="form-title">Client Intake</h2>
                    <p className="form-title-sub">
                      Fields marked with an asterisk (*) are required.
                    </p>
                    
                    {/* Name Row */}
                    <div className="form-row">
                      <div className="form-group">
                        <label>Legal First Name <span className="required">*</span></label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          className={fieldErrors.firstName ? 'error' : ''}
                          placeholder="Alexander"
                        />
                        {fieldErrors.firstName && <span className="error-msg">{fieldErrors.firstName}</span>}
                      </div>
                      <div className="form-group">
                        <label>Legal Last Name <span className="required">*</span></label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          className={fieldErrors.lastName ? 'error' : ''}
                          placeholder="Vance"
                        />
                        {fieldErrors.lastName && <span className="error-msg">{fieldErrors.lastName}</span>}
                      </div>
                    </div>

                    {/* Contact Row */}
                    <div className="form-row">
                      <div className="form-group">
                        <label>Professional Email <span className="required">*</span></label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={fieldErrors.email ? 'error' : ''}
                          placeholder="vance@enterprise.com"
                        />
                        {fieldErrors.email && <span className="error-msg">{fieldErrors.email}</span>}
                      </div>
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (212) 555-0199"
                        />
                      </div>
                    </div>

                    {/* Matter Classification */}
                    <div className="form-group">
                      <label>Practice Area</label>
                      <select name="caseType" value={formData.caseType} onChange={handleChange}>
                        <option value="">Select a practice area</option>
                        {caseTypes.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Opposing Party */}
                    <div className="form-group">
                      <label>Opposing Party <span className="optional">(if applicable)</span></label>
                      <input
                        type="text"
                        name="opposingParty"
                        value={formData.opposingParty}
                        onChange={handleChange}
                        placeholder="Entity or individual name"
                      />
                      <span className="field-hint">Required for conflict check</span>
                    </div>

                    {/* Budget Toggles */}
                    <div className="form-group budget-group">
                      <label>Budget Preference</label>
                      <div className="budget-toggles">
                        {budgetOptions.map(opt => (
                          <label key={opt.value} className={`budget-toggle ${formData.budgetPreference === opt.value ? 'active' : ''}`}>
                            <input
                              type="radio"
                              name="budgetPreference"
                              value={opt.value}
                              checked={formData.budgetPreference === opt.value}
                              onChange={handleChange}
                            />
                            <span>{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Case Brief */}
                    <div className="form-group">
                      <label>Case Brief <span className="required">*</span> <span className="optional">(Encrypted)</span></label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className={fieldErrors.message ? 'error' : ''}
                        rows={5}
                        placeholder="Briefly describe the urgent legal matter..."
                      />
                      {fieldErrors.message && <span className="error-msg">{fieldErrors.message}</span>}
                    </div>

                    {/* Disclaimer Checkbox */}
                    <div className="form-group checkbox-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          name="acceptedDisclaimer"
                          checked={formData.acceptedDisclaimer}
                          onChange={handleChange}
                        />
                        <span className="checkbox-custom"></span>
                        <span className="checkbox-text">
                          I acknowledge that this intake form is encrypted. Submission does not constitute an 
                          attorney-client relationship until formal engagement.
                        </span>
                      </label>
                      {fieldErrors.acceptedDisclaimer && <span className="error-msg">{fieldErrors.acceptedDisclaimer}</span>}
                    </div>

                    {submitError && <div className="submit-error">{submitError}</div>}
                    
                    <button type="submit" className={`submit-btn ${loading ? 'loading' : ''}`} disabled={loading}>
                      {loading ? (
                        <>
                          <span className="spinner"></span>
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Confidential Inquiry
                          <FaArrowRight className="btn-arrow" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="success-screen"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="success-icon-wrapper">
                      <FaRegCheckCircle className="success-icon" />
                    </div>
                    <h2 className="success-title">Inquiry Received</h2>
                    <p className="success-message">
                      Thank you for reaching out. A partner will review your case and respond shortly.
                    </p>
                    <div className="success-btn">
                      <div className="success-phone">
                        <FaPhoneAlt />
                        <span>Urgent? Call <strong>+1 (212) 555-0199</strong></span>
                      </div>
                      <button onClick={handleReset} className="reset-btn">
                        New Inquiry
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Col>
        </Row>

        {/* Global Presence Section */}
        <motion.div
          className="global-presence"
          initial="hidden"
          animate={controls}
          variants={fadeUp}
        >
          <div className="global-header">
            <h3>Global Presence</h3>
            <a href="#" className="global-link">View All Offices</a>
          </div>
          <div className="global-image-container">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80" 
              alt="New York Skyline"
              className="global-image"
            />
            <div className="global-overlay"></div>
            <div className="global-caption">
              <span>New York Headquarters</span>
              <h4>One World Trade Center</h4>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Contact;