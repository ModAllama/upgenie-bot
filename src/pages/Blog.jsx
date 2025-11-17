import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Blog() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Blog</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <p>Stay tuned for the latest updates, tips, and insights about freelancing and AI-powered job discovery.</p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Blog


