import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { 
  FaArrowRight, 
  FaSearch,
  FaRegClock,
  FaUser
} from 'react-icons/fa';
import { supabase } from '../../lib/supabase';
import '../insight/insight.css';

const Insights = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  
  // ─── FETCH BLOG POSTS ───
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        console.log('🔍 Fetching blog posts from Supabase...');
        
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .order('published_at', { ascending: false });

        if (error) {
          console.error('❌ Supabase error:', error);
          setPosts([]);
        } else {
          console.log('✅ Blog posts fetched:', data);
          console.log('📊 Count:', data?.length);
          setPosts(data || []);
        }
      } catch (err) {
        console.error('❌ Catch error:', err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // ─── FILTERS ───
  const categories = ['All', ...new Set(posts.map(p => p.category).filter(Boolean))];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All' || post.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const featuredPost = posts.find(p => p.is_featured === true) || posts[0];

  // ─── RENDER ───
  console.log('🔄 Rendering with posts:', posts.length); // Debug log

  return (
    <section className="insights-page">
      {/* ─── BACKGROUND LAYERS ─── */}
      <div className="in-bg-base"></div>
      <div className="in-bg-gradient"></div>
      <div className="in-bg-gold-glow"></div>
      <div className="in-bg-grid"></div>

      {/* ─── HERO SECTION ─── */}
      <div className="in-hero-container">
        <div className="in-hero-image">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80" 
            alt="Legal Insights"
            className="in-hero-img"
          />
          <div className="in-hero-overlay"></div>
        </div>

        <Container className="in-hero-content">
          <div className="in-hero-text">
            <h1 className="in-hero-title">
              Legal <span className="in-hero-gold">Insights</span>
            </h1>
            <div className="in-gold-line" />
            <p className="in-hero-subtitle">
              Analysis and commentary on the legal issues shaping global commerce, technology, and private wealth.
            </p>
          </div>
        </Container>
      </div>

      {/* ─── SEARCH & FILTER ─── */}
      <Container className="in-container">
        <div className="in-search-section">
          <div className="in-search-bar">
            <FaSearch className="in-search-icon" />
            <input 
              type="text" 
              placeholder="Search insights..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="in-search-input"
            />
          </div>
          <div className="in-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`in-filter-pill ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ─── DEBUG: Show posts count ─── */}
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', marginBottom: '20px' }}>
          Posts loaded: {posts.length} | Filtered: {filteredPosts.length}
        </div>

        {/* ─── FEATURED POST ─── */}
        {!loading && featuredPost && (
          <div className="in-featured">
            <div className="in-featured-image">
              <img 
                src={featuredPost.cover_image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80'} 
                alt={featuredPost.title}
              />
              <div className="in-featured-overlay"></div>
            </div>
            <div className="in-featured-content">
              <span className="in-featured-category">{featuredPost.category || 'Feature'}</span>
              <h2 className="in-featured-title">{featuredPost.title}</h2>
              <p className="in-featured-excerpt">{featuredPost.excerpt}</p>
              <div className="in-featured-meta">
                <span><FaRegClock /> {new Date(featuredPost.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                <span><FaUser /> {featuredPost.author || 'Editorial'}</span>
                <span>{featuredPost.read_time || '5'} min read</span>
              </div>
              <button className="in-featured-btn" onClick={() => navigate(`/insights/${featuredPost.slug}`)}>
                Read Article <FaArrowRight />
              </button>
            </div>
          </div>
        )}

        {/* ─── POST GRID ─── */}
        {loading ? (
          <div className="in-loading">
            <div className="in-spinner"></div>
            <p>Loading insights...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="in-empty">
            <p>No insights found.</p>
            <p style={{ fontSize: '0.8rem', marginTop: '8px', opacity: 0.5 }}>
              {posts.length === 0 ? 'No posts in database.' : 'Try adjusting your search or filter.'}
            </p>
          </div>
        ) : (
          <div className="in-grid">
            {filteredPosts.map((post, index) => (
              <article
                key={post.id}
                className="in-card"
                onClick={() => navigate(`/insights/${post.slug}`)}
              >
                <div className="in-card-image">
                  <img 
                    src={post.cover_image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80'} 
                    alt={post.title}
                  />
                  <div className="in-card-overlay"></div>
                  {post.category && (
                    <span className="in-card-category">{post.category}</span>
                  )}
                </div>
                <div className="in-card-content">
                  <h3 className="in-card-title">{post.title}</h3>
                  <p className="in-card-excerpt">{post.excerpt}</p>
                  <div className="in-card-footer">
                    <span className="in-card-date">
                      <FaRegClock /> {new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="in-card-read">{post.read_time || '5'} min</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
};

export default Insights;