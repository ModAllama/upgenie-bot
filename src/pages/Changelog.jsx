import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Changelog() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Changelog</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <h2>Recent Updates</h2>
            <div className="changelog-item">
              <h3>Version 2.0 - Genie Mode</h3>
              <p>Introducing Genie - AI assistant for freelancers with deep analysis capabilities</p>
            </div>
            <div className="changelog-item">
              <h3>Version 1.5 - Enhanced Notifications</h3>
              <p>Improved notification speed and accuracy</p>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Changelog


