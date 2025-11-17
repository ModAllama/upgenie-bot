import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaRobot } from 'react-icons/fa'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo-link">
            <div className="logo">
              <img src="/hero.jpg" alt="UpGenie" className="logo-img" />
              <span>UpGenie</span>
            </div>
          </Link>
          <div className="nav-links">
            <Link to="/genie" className={location.pathname === '/genie' ? 'active' : ''}>Genie</Link>
            <Link to="/#features" className={location.pathname === '/' ? 'active' : ''}>Features</Link>
            <Link to="/how-it-works" className={location.pathname === '/how-it-works' ? 'active' : ''}>How It Works</Link>
            <Link to="/pricing" className={location.pathname === '/pricing' ? 'active' : ''}>Pricing</Link>
            <Link to="/#reviews" className={location.pathname === '/' ? 'active' : ''}>Reviews</Link>
            <Link to="/#faq" className={location.pathname === '/' ? 'active' : ''}>FAQ</Link>
            <motion.a 
              href="https://t.me/upgenie_bot" 
              className="btn-primary"
              whileHover={{ scale: 1.02 }}
            >
              Get Started
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar

