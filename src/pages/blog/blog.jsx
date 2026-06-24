import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import '../blog/blog.css';

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [readingProgress, setReadingProgress] = useState(0);

  // ─── FETCH POST ───
  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        console.log('🔍 Fetching post with slug:', slug);
        
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('slug', slug)
          .single();

        if (error) {
          console.error('❌ Error fetching post:', error);
          setError('Post not found');
        } else {
          console.log('✅ Post found:', data);
          setPost(data);
        }
      } catch (err) {
        console.error('❌ Catch error:', err);
        setError('Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPost();
    }
  }, [slug]);

  // ─── READING PROGRESS ───
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setReadingProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ─── GENERATE PARTICLES ───
  useEffect(() => {
    const particleCount = 20;
    const container = document.getElementById('particles');
    
    if (container) {
      // Clear existing particles
      container.innerHTML = '';
      
      for(let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        
        const size = Math.random() * 3 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        const duration = Math.random() * 10 + 5;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        container.appendChild(particle);
      }
    }
  }, []);

  // ─── LOADING ───
  if (loading) {
    return (
      <div className="blog-post-page">
        <div className="blog-post-loading">
          <div className="blog-post-spinner"></div>
          <p>Loading article...</p>
        </div>
      </div>
    );
  }

  // ─── ERROR ───
  if (error || !post) {
    return (
      <div className="blog-post-page">
        <div className="blog-post-error">
          <h2>Article Not Found</h2>
          <p>The article you're looking for doesn't exist or has been removed.</p>
          <button onClick={() => navigate('/insights')} className="blog-post-back-btn">
            ← Back to Insights
          </button>
        </div>
      </div>
    );
  }

  // ─── RENDER ───
  return (
    <div className="blog-post-page">
      {/* Reading Progress Bar */}
      <div 
        className="reading-progress-bar" 
        style={{ width: `${readingProgress}%` }}
      ></div>

      {/* Particle Background */}
      <div className="particle-container" id="particles"></div>

      {/* ─── TOP NAVIGATION ─── */}
      <header className="blog-post-nav">
        <div className="blog-post-nav-content">
          <div className="blog-post-nav-left">
            <span className="material-symbols-outlined text-primary text-3xl">gavel</span>
            <span className="blog-post-nav-brand">Lex Elite</span>
          </div>
          <nav className="blog-post-nav-links">
            <a href="#" className="blog-post-nav-link">Insights</a>
            <a href="#" className="blog-post-nav-link">Strategy</a>
            <a href="#" className="blog-post-nav-link">Leadership</a>
            <span className="blog-post-nav-divider"></span>
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-secondary">search</span>
          </nav>
        </div>
      </header>

      {/* ─── HERO SECTION ─── */}
      <section className="blog-post-hero-section">
        <div className="blog-post-hero-bg">
          <div className="blog-post-hero-overlay"></div>
          <div 
            className="blog-post-hero-image"
            style={{ 
              backgroundImage: `url(${post.cover_image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80'})` 
            }}
          ></div>
        </div>
        <div className="blog-post-hero-content">
          <div className="blog-post-hero-badge">
            <span className="material-symbols-outlined text-secondary text-sm">star</span>
            <span className="blog-post-hero-badge-text">Executive Brief</span>
          </div>
          <h1 className="blog-post-hero-title">
            {post.title}
          </h1>
          <div className="blog-post-hero-meta">
            <div className="blog-post-hero-author">
              <div className="blog-post-hero-avatar">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhqwCbn45OECgpynQrRu8-GGEANtYUapQkVdCEQ5jZ1ekmKMs9ZBoKS3xiEfakZ0GlwJddkd__UffA0j22j_gBWNhXyYgZsYxWp0irKCEqt7govFWi-m4qP8rk1HZe7kXDi0EB8i7dOKgccxkEbD7VfUkeYeVs0nqpPrNS5EXIBgGPsnoHNQyZD9DB_2P5kReFJaW1eSHx_sEog55GZ2qcCinS7-akzBLt00SudSDcmtOp6TJC3OlGS4a7wrqpHy2g0_GpjAoLOhdq" 
                  alt={post.author || 'Author'}
                />
              </div>
              <div>
                <p className="blog-post-hero-author-name">{post.author || 'Editorial Team'}</p>
                <p className="blog-post-hero-author-title">Senior Legal Strategist</p>
              </div>
            </div>
            <div className="blog-post-hero-divider"></div>
            <div className="blog-post-hero-time">
              <span className="material-symbols-outlined text-on-surface-variant text-sm">schedule</span>
              <span className="blog-post-hero-time-text">{post.read_time || '6 min read'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ARTICLE CONTENT ─── */}
      <article className="blog-post-article">
        {/* Sidebar */}
        <aside className="blog-post-sidebar">
          <div className="blog-post-sidebar-sticky">
            <div className="blog-post-key-takeaways">
              <h3 className="blog-post-key-takeaways-title">
                <span className="material-symbols-outlined text-secondary">lightbulb</span>
                Key Takeaways
              </h3>
              <ul className="blog-post-key-takeaways-list">
                <li className="blog-post-key-takeaway-item">
                  <span className="blog-post-key-takeaway-number">01</span>
                  <p>Decentralized protocols are fundamentally reshaping cross-border discovery processes.</p>
                </li>
                <li className="blog-post-key-takeaway-item">
                  <span className="blog-post-key-takeaway-number">02</span>
                  <p>AI-driven predictive modeling is now a prerequisite for high-stakes corporate defense.</p>
                </li>
                <li className="blog-post-key-takeaway-item">
                  <span className="blog-post-key-takeaway-number">03</span>
                  <p>Sustainability and ESG transparency mandates are the new theater for global litigation.</p>
                </li>
              </ul>
            </div>
            <div className="blog-post-newsletter">
              <p className="blog-post-newsletter-label">Newsletter</p>
              <h4 className="blog-post-newsletter-title">The Elite Intel</h4>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="blog-post-newsletter-input"
              />
              <button className="blog-post-newsletter-btn">
                Subscribe
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="blog-post-main">
          <div className="blog-post-body">
            <p className="blog-post-body-first">
              {post.content || post.excerpt || 'The legal landscape is no longer shifting—it has already been rebuilt. As we navigate the complex corridors of 2024, global litigation has transitioned from a battle of precedents to a war of data orchestration. Executive leaders must now understand that the traditional boundaries of sovereign law are being superseded by the digital flow of information.'}
            </p>
            <p className="blog-post-body-text">
              In the current climate, a localized dispute in a single jurisdiction can ripple across continents within hours, triggered by automated compliance algorithms and cross-border regulatory alliances. We are seeing a convergence of technology and law that demands a new kind of intellectual leadership—one that values foresight as much as historical defense.
            </p>

            {/* Pull Quote */}
            <blockquote className="blog-post-pull-quote">
              <span className="blog-post-pull-quote-icon">“</span>
              <p className="blog-post-pull-quote-text">
                In the digital era, jurisdiction is no longer defined by borders, but by data flow.
              </p>
              <footer className="blog-post-pull-quote-footer">— JULIAN VANCE, 2024</footer>
            </blockquote>

            <h2 className="blog-post-heading">The Rise of Algorithmic Jurisprudence</h2>
            <p className="blog-post-body-text">
              Artificial Intelligence is no longer a peripheral tool; it is the infrastructure. Today's litigation strategies are increasingly informed by predictive analytics that can simulate trial outcomes across multiple jurisdictions simultaneously. This 'Algorithmic Jurisprudence' allows for a proactive stance, where potential risks are neutralized before a filing is even made.
            </p>

            <div className="blog-post-image-container">
              <div 
                className="blog-post-image"
                style={{ 
                  backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80)'
                }}
              ></div>
            </div>

            <p className="blog-post-body-text">
              However, the reliance on these systems brings new ethical and legal challenges. The 'black box' problem in AI decision-making is becoming a central point of contention in high-stakes corporate law. How does one defend a decision made by a machine? This is the new frontier for legal theorists and practitioners alike.
            </p>
          </div>

          {/* Share Section */}
          <div className="blog-post-share">
            <span className="blog-post-share-label">Share this Insight</span>
            <div className="blog-post-share-buttons">
              <button className="blog-post-share-btn">
                <span className="material-symbols-outlined text-sm">share</span>
              </button>
              <button className="blog-post-share-btn">
                <span className="material-symbols-outlined text-sm">content_copy</span>
              </button>
              <button className="blog-post-share-btn">
                <span className="material-symbols-outlined text-sm">bookmark</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* ─── BACK BUTTON ─── */}
      <div className="blog-post-back-container">
        <button onClick={() => navigate('/insights')} className="blog-post-back-btn">
          ← Back to Insights
        </button>
      </div>

      {/* ─── FOOTER ─── */}
      <footer className="blog-post-footer">
        <div className="blog-post-footer-grid">
          <div className="blog-post-footer-brand">
            <div className="blog-post-footer-brand-inner">
              <span className="material-symbols-outlined text-secondary text-2xl">gavel</span>
              <span className="blog-post-footer-brand-name">Lex Elite</span>
            </div>
            <p className="blog-post-footer-brand-desc">
              Elevating the discourse of global litigation through intellectual leadership and executive insights.
            </p>
          </div>
          <div className="blog-post-footer-links">
            <h5 className="blog-post-footer-heading">Practice Areas</h5>
            <ul>
              <li><a href="#">Cross-Border Disputes</a></li>
              <li><a href="#">Digital Jurisprudence</a></li>
              <li><a href="#">ESG Compliance</a></li>
            </ul>
          </div>
          <div className="blog-post-footer-links">
            <h5 className="blog-post-footer-heading">Resources</h5>
            <ul>
              <li><a href="#">Legal Briefs</a></li>
              <li><a href="#">Market Reports</a></li>
              <li><a href="#">Case Studies</a></li>
            </ul>
          </div>
          <div className="blog-post-footer-links">
            <h5 className="blog-post-footer-heading">Legal</h5>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="blog-post-footer-bottom">
          <p>© 2024 Lex Elite. All Rights Reserved.</p>
        </div>
      </footer>

      {/* ─── MOBILE NAV ─── */}
      <nav className="blog-post-mobile-nav">
        <div className="blog-post-mobile-nav-item active">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="blog-post-mobile-nav-label">Home</span>
        </div>
        <div className="blog-post-mobile-nav-item">
          <span className="material-symbols-outlined">menu_book</span>
          <span className="blog-post-mobile-nav-label">Insights</span>
        </div>
        <div className="blog-post-mobile-nav-item">
          <span className="material-symbols-outlined">bookmarks</span>
          <span className="blog-post-mobile-nav-label">Library</span>
        </div>
        <div className="blog-post-mobile-nav-item">
          <span className="material-symbols-outlined">person</span>
          <span className="blog-post-mobile-nav-label">Account</span>
        </div>
      </nav>
    </div>
  );
};

export default BlogPost;