import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Help() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Help Center</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about UpGenie.</p>
            <h3>Getting Started</h3>
            <p>Check our <a href="/documentation">Documentation</a> for detailed guides.</p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Help


