import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaRobot, FaBrain, FaChartLine, FaLightbulb, FaShieldAlt, FaRocket } from 'react-icons/fa'
import { FaTelegram, FaTwitter, FaLinkedin, FaReddit } from 'react-icons/fa'
import { FaStar } from 'react-icons/fa'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Genie() {
  const genieFeatures = [
    {
      icon: <FaBrain />,
      title: 'Intelligent Analysis',
      desc: 'Genie analyzes client history, payment patterns, and project requirements to give you actionable insights.',
      color: '#14a800'
    },
    {
      icon: <FaChartLine />,
      title: 'Competitor Intelligence',
      desc: 'Understand your competition better. Genie shows you who you\'re up against and how to stand out.',
      color: '#37d67a'
    },
    {
      icon: <FaLightbulb />,
      title: 'Smart Recommendations',
      desc: 'Get personalized recommendations on which jobs to apply for based on your skills and experience.',
      color: '#6ee7b7'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Risk Assessment',
      desc: 'Know before you apply. Genie evaluates client reliability and project viability.',
      color: '#14a800'
    },
    {
      icon: <FaRocket />,
      title: 'Proposal Optimization',
      desc: 'Genie helps you craft winning proposals that highlight your strengths and address client needs.',
      color: '#37d67a'
    },
  ]

  const genieReviews = [
    {
      platform: 'Telegram',
      icon: <FaTelegram />,
      name: 'Sarah Chen',
      role: 'Freelance Designer',
      rating: 5,
      text: 'Genie is like having a personal assistant that never sleeps. It analyzes every job posting and tells me exactly which ones are worth my time. My win rate increased by 40%!',
      verified: true,
    },
    {
      platform: 'Twitter',
      icon: <FaTwitter />,
      name: 'Mike Johnson',
      role: 'Web Developer',
      rating: 5,
      text: 'The competitor analysis feature is incredible. Genie shows me who else is bidding and helps me position my proposal perfectly. I\'ve won 3 projects this month!',
      verified: true,
    },
    {
      platform: 'LinkedIn',
      icon: <FaLinkedin />,
      name: 'Emily Rodriguez',
      role: 'Content Writer',
      rating: 5,
      text: 'As a solo freelancer, Genie gives me the insights I need to compete with agencies. The AI chat feature answers all my questions about clients instantly.',
      verified: true,
    },
    {
      platform: 'Reddit',
      icon: <FaReddit />,
      name: 'David Kim',
      role: 'Marketing Specialist',
      rating: 5,
      text: 'Genie\'s proposal suggestions are spot-on. It understands the job requirements and my background, creating proposals that actually get responses.',
      verified: true,
    },
  ]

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
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="genie-hero">
        <div className="container">
          <motion.div
            className="genie-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="genie-logo-container">
              <FaRobot className="genie-main-icon" />
            </div>
            
            <motion.h1
              className="genie-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Meet <span className="gradient-text">Genie</span>
            </motion.h1>
            
            <motion.p
              className="genie-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Your AI-powered assistant designed specifically for <strong>freelancers</strong> (not agencies). 
              Genie collects information, analyzes insights, and helps you understand clients and competitors 
              to win more jobs.
            </motion.p>

            <motion.div
              className="genie-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <motion.a
                href="https://t.me/upgenie_bot"
                className="btn-primary btn-large"
                whileHover={{ scale: 1.02 }}
              >
                Start Using Genie
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Genie Animation */}
          <motion.div
            className="genie-animation-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="genie-workflow">
              {[
                { step: '1', text: 'Genie scans job postings', icon: '🔍' },
                { step: '2', text: 'Analyzes client history', icon: '📊' },
                { step: '3', text: 'Identifies competitors', icon: '👥' },
                { step: '4', text: 'Provides insights', icon: '💡' },
                { step: '5', text: 'Helps you win!', icon: '🎯' },
              ].map((item, index) => {
                const [ref, inView] = useInView({
                  triggerOnce: true,
                  threshold: 0.3
                })
                
                return (
                  <motion.div
                    key={index}
                    ref={ref}
                    className="workflow-step"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className="workflow-icon">{item.icon}</div>
                    <div className="workflow-number">{item.step}</div>
                    <p>{item.text}</p>
                    {index < 4 && <div className="workflow-arrow">→</div>}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How Genie Works */}
      <section className="genie-features">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            How Genie Helps Freelancers
          </motion.h2>
          
          <div className="genie-features-grid">
            {genieFeatures.map((feature, index) => {
              const [ref, inView] = useInView({
                triggerOnce: true,
                threshold: 0.2
              })
              
              return (
                <motion.div
                  key={index}
                  ref={ref}
                  className="genie-feature-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div
                    className="genie-feature-icon"
                    style={{ color: feature.color }}
                  >
                    {feature.icon}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Genie Reviews */}
      <section className="genie-reviews">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What Freelancers Say About Genie
          </motion.h2>
          
          <div className="reviews-grid">
            {genieReviews.map((review, index) => {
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
            <h2>Ready to Let Genie Help You Win More Jobs?</h2>
            <p>Join thousands of freelancers using Genie to get ahead</p>
            <div className="cta-buttons">
              <motion.a
                href="https://t.me/upgenie_bot"
                className="btn-primary btn-large"
                whileHover={{ scale: 1.02 }}
              >
                Start Free Trial
              </motion.a>
              <motion.a
                href="/pricing"
                className="btn-secondary btn-large"
                whileHover={{ scale: 1.02 }}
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

export default Genie

