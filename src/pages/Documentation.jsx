import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Documentation() {
  return (
    <div className="app">
      <Navbar />
      <section className="page-content">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>Documentation</motion.h1>
          <motion.div className="content-box" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <h2>Getting Started</h2>
            <p>Welcome to UpGenie documentation. Here you'll find everything you need to get started with our AI-powered job analyzer.</p>
            <h3>Quick Start Guide</h3>
            <ol>
              <li>Start a conversation with <a href="https://t.me/upgenie_bot">@upgenie_bot</a> on Telegram</li>
              <li>Follow the setup wizard to configure your preferences</li>
              <li>Create your first job feed</li>
              <li>Start receiving instant job alerts!</li>
            </ol>
            <h3>Features</h3>
            <ul>
              <li>Instant Job Notifications</li>
              <li>AI Client Analysis</li>
              <li>Competitor Intelligence</li>
              <li>AI Proposal Generator</li>
            </ul>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Documentation


