import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Privacy() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Privacy Policy</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <p>Last updated: November 2024</p>
            <h2>1. Information We Collect</h2>
            <p>We collect information necessary to provide our services, including job preferences and usage data.</p>
            <h2>2. How We Use Your Information</h2>
            <p>We use your information to provide, maintain, and improve our services.</p>
            <h2>3. Data Security</h2>
            <p>We implement appropriate security measures to protect your information.</p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Privacy


