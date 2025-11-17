import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function HowItWorks() {
  const feedVideo = '../public/assets/videos/create-feed-demo.mp4'

  return (
    <div className="app">
      <div className="animated-background">
        <motion.div className="bg-blob blob-1" animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="bg-blob blob-2" animate={{ x: [0, -80, 0], y: [0, -60, 0], scale: [1, 1.1, 1] }} transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      <Navbar />

      <section className="how-it-works-page">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">How It Works</h1>
            <p className="page-subtitle">Get started in 5 minutes and start winning more gigs today</p>
          </motion.div>

          <div className="setup-demo-section">
            <div className="setup-content">
              <motion.div
                className="setup-text"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2>5 Minutes to Set Up – Countless Hours Saved</h2>
                <div className="setup-steps">
                  {[
                    { num: '1', title: 'Launch UpGenie on Telegram', desc: 'Follow the link and tap "Start" to begin. You\'ll get a welcome message with instructions.' },
                    { num: '2', title: 'Set Up Your Feeds', desc: 'Use our intuitive interface to configure job feeds with your preferred filters and preferences.' },
                    { num: '3', title: 'Get Instant Notifications', desc: 'Receive real-time job alerts directly in your Telegram chat, powered by AI analysis.' },
                    { num: '4', title: 'Apply Early & Win More', desc: 'Be among the first to apply with AI-generated insights and proposals that stand out.' },
                  ].map((step, index) => {
                    const [ref, inView] = useInView({
                      triggerOnce: true,
                      threshold: 0.3
                    })
                    
                    return (
                      <motion.div
                        key={index}
                        ref={ref}
                        className="setup-step"
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <div className="setup-number">{step.num}</div>
                        <div>
                          <h4>{step.title}</h4>
                          <p>{step.desc}</p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>

              <motion.div
                className="setup-visual"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="phone-mockup-secondary">
                  <div className="phone-frame">
                    <div className="phone-screen">
                      <div className="phone-video-container">
                        <video
                          src={feedVideo}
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
                        <div className="phone-content-secondary phone-content-fallback">
                          <div className="phone-tabs">
                            <div className="tab active">Feeds</div>
                            <div className="tab">Analysis</div>
                            <div className="tab">Insights</div>
                          </div>
                          <div className="phone-feed-list">
                            <div className="feed-item">
                              <div className="feed-icon">💼</div>
                              <div className="feed-info">
                                <div className="feed-name">Web Development</div>
                                <div className="feed-count">12 new jobs</div>
                              </div>
                            </div>
                            <div className="feed-item">
                              <div className="feed-icon">🎨</div>
                              <div className="feed-info">
                                <div className="feed-name">Design Projects</div>
                                <div className="feed-count">8 new jobs</div>
                              </div>
                            </div>
                            <div className="feed-item">
                              <div className="feed-icon">📱</div>
                              <div className="feed-info">
                                <div className="feed-name">Mobile Apps</div>
                                <div className="feed-count">5 new jobs</div>
                              </div>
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

          {/* How It Works Steps */}
          <section className="how-it-works">
            <div className="container">
              <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HowItWorks

