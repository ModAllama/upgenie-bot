import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Refund() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Refund Policy</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <p>Last updated: November 2024</p>
            <h2>Refund Eligibility</h2>
            <p>We offer a 14-day free trial for all plans. If you're not satisfied within the first 14 days, you can cancel without charge.</p>
            <h2>Refund Process</h2>
            <p>Contact us at support@upgenie.com or through Telegram to request a refund.</p>
            <h2>Non-Refundable Items</h2>
            <p>Refunds are not available after the 14-day trial period has ended.</p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Refund


