import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaStar, FaTelegram, FaTwitter, FaLinkedin, FaReddit } from 'react-icons/fa'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Home() {
  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const heroVideo = '../public/assets/videos/hero-job-streams.mp4'

  return (
    <div className="app">
      {/* Animated Background */}
      <div className="animated-background">
        <motion.div
          className="bg-blob blob-1"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="bg-blob blob-2"
          animate={{
            x: [0, -80, 0],
            y: [0, -60, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="bg-blob blob-3"
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <Navbar />

      {/* Hero Section - GigRadar Style */}
      <section className="hero">
        <div className="container">
          <div className="hero-wrapper">
            <motion.div 
              className="hero-content"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                className="hero-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <span className="badge-text">Excellent</span>
                <div className="badge-stars">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="star-icon" />
                  ))}
                </div>
                <span className="badge-reviews">Based on 158 reviews</span>
              </motion.div>
              
              <motion.h1 
                className="hero-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Your AI<br />
                <span className="gradient-text">Business Manager</span><br />
                for Upwork
              </motion.h1>
              
              <motion.p 
                className="hero-subtitle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Extend your team with an AI-powered analyzer, real-time job feed alerts, 
                conversion analytics, and profile optimization tech!
              </motion.p>
              
              <motion.div 
                className="hero-buttons"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <motion.a 
                  href="https://t.me/upgenie_bot" 
                  className="btn-primary btn-large"
                  whileHover={{ scale: 1.02 }}
                >
                  Get Started
                </motion.a>
                <motion.a 
                  href="/how-it-works" 
                  className="btn-secondary btn-large"
                  whileHover={{ scale: 1.02 }}
                >
                  See How It Works
                </motion.a>
              </motion.div>
              
              <motion.div 
                className="hero-stats"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <motion.div 
                  className="stat"
                  whileHover={{ opacity: 0.8 }}
                >
                  <div className="stat-number">800+</div>
                  <div className="stat-label">Scaling Agencies</div>
                </motion.div>
                <motion.div 
                  className="stat"
                  whileHover={{ opacity: 0.8 }}
                >
                  <div className="stat-number">$15M+</div>
                  <div className="stat-label">Revenue Generated</div>
                </motion.div>
                <motion.div 
                  className="stat"
                  whileHover={{ opacity: 0.8 }}
                >
                  <div className="stat-number">20K+</div>
                  <div className="stat-label">Contracts Opened</div>
                </motion.div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="hero-visual"
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              <div className="phone-mockup">
                <div className="phone-frame">
                  <div className="phone-screen">
                    <div className="phone-video-container">
                      <video 
                        src={heroVideo}
                        className="phone-video"
                        autoPlay
                        loop
                        muted
                        playsInline
                        onError={(e) => {
                          e.target.style.display = 'none'
                          const fallback = e.target.nextElementSibling
                          if (fallback) fallback.style.display = 'block'
                        }}
                      />
                      <div className="phone-content phone-content-fallback" style={{ display: 'none' }}>
                        <div className="phone-header">UpGenie AI</div>
                        <div className="phone-notification">
                          <div className="notification-icon">🔔</div>
                          <div className="notification-content">
                            <div className="notification-title">New Job Alert</div>
                            <div className="notification-text">Web Developer needed - $5,000 budget</div>
                          </div>
                        </div>
                        <div className="phone-ai-analysis">
                          <div className="ai-badge">AI Analysis Ready</div>
                          <div className="ai-stats">
                            <div className="ai-stat-item">Client: 4.8★ rating</div>
                            <div className="ai-stat-item">Competitors: 12 active</div>
                            <div className="ai-stat-item">Match: 92%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works - GigRadar Style */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            How It Works
          </motion.h2>
          
          <div className="steps-container">
            {[
              {
                step: '01',
                title: 'Add our dedicated AI to your workflow',
                desc: 'We will set up your account immediately. Quick onboarding - set everything up in a few hours. Conduct a call with our team to fine-tune your settings.',
              },
              {
                step: '02',
                title: 'Specify what kind of projects you are looking for',
                desc: 'Train the AI by identifying which jobs fit your ideal client profile. The more jobs you identify, the better the bot becomes at finding relevant opportunities.',
              },
              {
                step: '03',
                title: 'Wait for the leads to start knocking',
                desc: 'Receive instant notifications about new job opportunities. Leverage automation to move fast and always stay ahead of the competition.',
              },
            ].map((item, index) => {
              const [ref, inView] = useInView({
                triggerOnce: true,
                threshold: 0.3
              })
              
              return (
                <motion.div
                  key={index}
                  ref={ref}
                  className="step-card"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="step-number-large">{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="always-first">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Always Be First To Apply For Jobs You Like</h2>
            <p className="section-description">
              With UpGenie AI, you don't need to check job feeds manually. Get instant notifications, 
              deep AI analysis, and intelligent insights—all in one powerful tool.
            </p>
          </motion.div>
          <div className="features-grid">
            {[
              { icon: '⚡', title: 'Instant Job Alerts', desc: 'Get job notifications within seconds after they\'re posted. Be the first to apply and increase your chances of landing the perfect gig.' },
              { icon: '🤖', title: 'AI Client Analysis', desc: 'Deep AI analysis of client history, past projects, hiring patterns, and payment behavior. Know exactly who you\'re working with before you apply.' },
              { icon: '🎯', title: 'Competitor Intelligence', desc: 'Analyze potential competitors\' profiles, their past work, and success rates. Understand the competition and position yourself strategically.' },
              { icon: '💬', title: 'Deep AI Chat', desc: 'Chat with AI about client\'s older projects, competitor profiles, and freelancer backgrounds. Get answers to any question instantly.' },
              { icon: '✍️', title: 'AI Proposal Generator', desc: 'Generate winning proposals in seconds using AI that understands the job, client preferences, and your unique strengths.' },
              { icon: '📊', title: 'Platform Insights', desc: 'Access comprehensive data insights about jobs published on the platform. Track trends, identify opportunities, and make data-driven decisions.' },
              { icon: '📝', title: 'Export to Docs & Notion', desc: 'Collect all jobs from any feed and export them directly to Google Docs or Notion. Stay organized and never miss an opportunity.' },
              { icon: '🔍', title: 'Advanced Filtering', desc: 'Receive only the jobs you\'re interested in. We support more filters than traditional platforms, giving you precise control.' },
            ].map((feature, index) => {
              const [ref, inView] = useInView({
                triggerOnce: true,
                threshold: 0.2
              })
              
              return (
                <motion.div
                  key={index}
                  ref={ref}
                  className="feature-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section - Social Media Reviews */}
      <section id="reviews" className="reviews-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What Our Users Say
          </motion.h2>
          <motion.p 
            className="section-description"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Real reviews from freelancers across different platforms
          </motion.p>
          
          <div className="reviews-grid">
            {[
              {
                platform: 'Telegram',
                icon: <FaTelegram />,
                name: 'Max Privalov',
                role: 'CEO @ Peiko',
                rating: 5,
                text: 'I never thought it would work! UpGenie transformed our lead generation process completely. We\'ve seen a 23% conversion rate and 8,000% ROI.',
                verified: true,
              },
              {
                platform: 'Twitter',
                icon: <FaTwitter />,
                name: 'Anna Shtonda',
                role: 'CEO @ Shtonda Design',
                rating: 5,
                text: 'I grew my agency to over $60k! The AI proposal generator is incredible. I\'ve never written better proposals so quickly.',
                verified: true,
              },
              {
                platform: 'LinkedIn',
                icon: <FaLinkedin />,
                name: 'Alex Rodriguez',
                role: 'CEO @ Areia Consulting',
                rating: 5,
                text: 'I\'d never use Upwork without UpGenie! It\'s a game-changer. The competitor analysis feature gives me an edge.',
                verified: true,
              },
              {
                platform: 'Reddit',
                icon: <FaReddit />,
                name: 'Ivan Nazarov',
                role: 'Freelancer',
                rating: 5,
                text: 'We\'ve been using UpGenie for over a year now, and it\'s made a noticeable difference. The AI works overnight and on weekends - a real time-saver!',
                verified: true,
              },
              {
                platform: 'Telegram',
                icon: <FaTelegram />,
                name: 'Pavlo Kravchenko',
                role: 'Head of Sales @ Wedex',
                rating: 5,
                text: 'In five months we achieved great results. Average conversion is 25% and response rate is about 10%. UpGenie is one of our best lead generators.',
                verified: true,
              },
              {
                platform: 'Twitter',
                icon: <FaTwitter />,
                name: 'Alexander Sanivsky',
                role: 'Agency Owner',
                rating: 5,
                text: 'Tested for one quarter, closed 2 deals, $3k in MMR. The $9.99 subscription brought $18k in recurring revenue. 10X return!',
                verified: true,
              },
            ].map((review, index) => {
              const [ref, inView] = useInView({
                triggerOnce: true,
                threshold: 0.2
              })
              
              return (
                <motion.div
                  key={index}
                  ref={ref}
                  className="review-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="review-header">
                    <div className="review-platform">
                      <span className="platform-icon">{review.icon}</span>
                      <span className="platform-name">{review.platform}</span>
                      {review.verified && <span className="verified-badge">✓ Verified</span>}
                    </div>
                    <div className="review-stars">
                      {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} className="star-filled" />
                      ))}
                    </div>
                  </div>
                  <p className="review-text">"{review.text}"</p>
                  <div className="review-author">
                    <div className="author-info">
                      <strong>{review.name}</strong>
                      <span>{review.role}</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="case-studies">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Success Stories
          </motion.h2>
          <div className="case-studies-grid">
            {[
              {
                icon: '💼',
                title: 'Web Development Agency',
                role: 'CEO @ TechAgency',
                stats: { bids: '1,500', replies: '300', deals: '190' },
                metrics: { winRate: '23%', roi: '8,000%' },
                quote: 'The AI analysis helped me understand clients better than ever. I can now identify the best opportunities instantly.',
              },
              {
                icon: '🎨',
                title: 'Design Studio',
                role: 'CEO @ DesignStudio',
                stats: { bids: '1,000', replies: '150', deals: '6' },
                metrics: { winRate: '15%', roi: '650%' },
                quote: 'The AI proposal generator is a game-changer. I\'ve never written better proposals so quickly.',
              },
              {
                icon: '📱',
                title: 'Marketing Agency',
                role: 'CEO @ MarketingPro',
                stats: { bids: '500', replies: '70', deals: '4' },
                metrics: { winRate: '14%', roi: '433%' },
                quote: 'Competitor analysis feature gives me an edge. I know exactly how to position myself to win.',
              },
            ].map((study, index) => {
              const [ref, inView] = useInView({
                triggerOnce: true,
                threshold: 0.2
              })
              
              return (
                <motion.div
                  key={index}
                  ref={ref}
                  className="case-study-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="case-study-header">
                    <div className="case-study-icon">{study.icon}</div>
                    <div>
                      <h3>{study.title}</h3>
                      <p className="case-study-role">{study.role}</p>
                    </div>
                  </div>
                  <div className="case-study-stats">
                    <div className="case-stat">
                      <div className="case-stat-value">{study.stats.bids}</div>
                      <div className="case-stat-label">Bids Sent</div>
                    </div>
                    <div className="case-stat">
                      <div className="case-stat-value">{study.stats.replies}</div>
                      <div className="case-stat-label">Replies</div>
                    </div>
                    <div className="case-stat">
                      <div className="case-stat-value">{study.stats.deals}</div>
                      <div className="case-stat-label">Deals Closed</div>
                    </div>
                  </div>
                  <div className="case-study-metrics">
                    <div className="metric">
                      <span className="metric-label">Win Rate:</span>
                      <span className="metric-value">{study.metrics.winRate}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">ROI:</span>
                      <span className="metric-value">{study.metrics.roi}</span>
                    </div>
                  </div>
                  <p className="case-study-quote">{study.quote}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="faq-list">
            {[
              {
                q: 'What makes UpGenie better than manual job searching?',
                a: 'UpGenie combines instant notifications with powerful AI analysis. You don\'t just get alerts—you get deep insights into clients, competitors, and opportunities. This combination of speed, intelligence, and automation gives you a significant advantage in the freelance marketplace.',
              },
              {
                q: 'How does the AI analysis work?',
                a: 'Our AI analyzes client history, past projects, payment patterns, and competitor profiles. It processes thousands of data points to give you actionable insights about each opportunity, helping you make informed decisions before applying.',
              },
              {
                q: 'Can I export jobs to Google Docs or Notion?',
                a: 'Yes! Both Basic and Professional plans allow you to export all jobs from any feed directly to Google Docs or Notion. This helps you stay organized and never miss an opportunity, even when you\'re offline.',
              },
              {
                q: 'What\'s the difference between Basic and Professional plans?',
                a: 'Basic plan ($4.99/month) includes instant notifications, filtering, and platform insights. Professional plan ($9.99/month) adds AI client analysis, competitor intelligence, deep AI chat, and AI proposal generator. Both plans include export to Docs/Notion, platform analytics, and a 14-day free trial.',
              },
              {
                q: 'How quickly do I receive job alerts?',
                a: 'Our system monitors job boards continuously and sends alerts within seconds of a new job being posted. This gives you a significant advantage in applying early and being among the first candidates.',
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes! Both plans include a 14-day free trial with no credit card required. You can test all features and see the value UpGenie provides before committing.',
              },
            ].map((item, index) => {
              const [ref, inView] = useInView({
                triggerOnce: true,
                threshold: 0.2
              })
              
              return (
                <motion.div
                  key={index}
                  ref={ref}
                  className="faq-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <button className="faq-question" onClick={() => toggleFaq(index)}>
                    <span>{item.q}</span>
                    <span className="faq-icon">{openFaq === index ? '−' : '+'}</span>
                  </button>
                  {openFaq === index && (
                    <motion.div
                      className="faq-answer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.a}
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Stop The Job Searching Hassle</h2>
            <p>It's Time to Find Jobs The Smart Way</p>
            <p className="cta-subtitle">
              Create your feed in minutes and start receiving AI-powered job insights immediately. 
              800+ agencies are already applying earlier and winning more gigs.
            </p>
            <div className="cta-buttons">
              <motion.a
                href="https://t.me/upgenie_bot"
                className="btn-primary btn-large"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Trial
              </motion.a>
              <motion.a
                href="/pricing"
                className="btn-secondary btn-large"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View Pricing
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home

