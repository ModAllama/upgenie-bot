import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Genie from './pages/Genie'
import Pricing from './pages/Pricing'
import HowItWorks from './pages/HowItWorks'
import Documentation from './pages/Documentation'
import Blog from './pages/Blog'
import Status from './pages/Status'
import Changelog from './pages/Changelog'
import Contact from './pages/Contact'
import Help from './pages/Help'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import Refund from './pages/Refund'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/genie" element={<Genie />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/documentation" element={<Documentation />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/status" element={<Status />} />
      <Route path="/changelog" element={<Changelog />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/help" element={<Help />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/refund" element={<Refund />} />
    </Routes>
  )
}

export default App
