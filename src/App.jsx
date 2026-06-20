import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './component/navbar'
import Home from './pages/home'
import Contact from './pages/contact/contact'
import CaseResults from './pages/case result/case'
import PracticeAreas from './pages/expertise/expertise'
import Attorneys from './pages/meetourteam/team'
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
            <Route path="/attorneys" element={<Attorneys />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App