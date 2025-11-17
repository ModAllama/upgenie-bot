import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Terms() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Terms of Service</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <p>Last updated: November 2024</p>
            <h2>1. Acceptance of Terms</h2>
            <p>By using UpGenie, you agree to these terms of service.</p>
            <h2>2. Service Description</h2>
            <p>UpGenie provides AI-powered job analysis and notification services for freelancers.</p>
            <h2>3. User Responsibilities</h2>
            <p>Users are responsible for maintaining the security of their accounts and complying with platform policies.</p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Terms


