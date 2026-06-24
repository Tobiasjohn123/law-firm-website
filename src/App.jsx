import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './component/navbar'
import Home from './pages/home'
import Contact from './pages/contact/contact'
import CaseResults from './pages/case result/case'
import PracticeAreas from './pages/expertise/expertise'
import Attorneys from './pages/meetourteam/team'
import Insights from './pages/insight/insight'
import BlogPost from './pages/blog/blog'
import About from './component/about/about'
import Testimonials from './component/testimonial/testimonial'  
import Footer from './component/footer/footer'
import './index.css'

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/case-results" element={<CaseResults />} />
            <Route path="/practice-areas" element={<PracticeAreas />} />
            <Route path="/attorneys" element={<Attorneys />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<BlogPost />} />
            <Route path="/testimonials" element={<Testimonials />} />  {/* ← ADD THIS */}
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App