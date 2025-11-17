import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Contact() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Contact Us</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <p>Get in touch with our team:</p>
            <ul>
              <li>Telegram: <a href="https://t.me/upgenie_bot">@upgenie_bot</a></li>
              <li>Email: support@upgenie.com</li>
            </ul>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Contact


