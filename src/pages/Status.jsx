import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Status() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Status</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <div className="status-indicator">
              <div className="status-dot online"></div>
              <span>All systems operational</span>
            </div>
            <p>UpGenie is running smoothly. All services are up and running.</p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Status


