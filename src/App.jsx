import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './component/navbar'
import Home from './pages/home'
import Contact from './pages/contact/contact'
import CaseResults from './pages/case result/case'
import PracticeAreas from './pages/PracticeAreas'
import './index.css'

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/case-results" element={<CaseResults />} />
            <Route path="/practice-areas" element={<PracticeAreas />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App