import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Pricing() {
  return (
    <div className="app">
      <div className="animated-background">
        <motion.div className="bg-blob blob-1" animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="bg-blob blob-2" animate={{ x: [0, -80, 0], y: [0, -60, 0], scale: [1, 1.1, 1] }} transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      <Navbar />

      <section className="pricing-page">
        <div className="container">
          <motion.div
            className="pricing-header-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Simple, Transparent Pricing</h1>
            <p className="page-subtitle">Both plans include 14-day free trial. No credit card required.</p>
          </motion.div>

          <div className="pricing-comparison">
            <motion.div
              className="pricing-card"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <div className="pricing-header">
                <h3>Basic</h3>
                <div className="pricing-price">
                  <span className="price-amount">$4.99</span>
                  <span className="price-period">/month</span>
                </div>
                <div className="trial-badge">14-day free trial</div>
                <p className="pricing-description">Perfect for freelancers who want instant notifications</p>
              </div>
              <ul className="pricing-features">
                <li>✓ Instant job notifications</li>
                <li>✓ Advanced filtering options</li>
                <li>✓ Multiple feed management</li>
                <li>✓ Export to Docs & Notion</li>
                <li>✓ Platform insights & analytics</li>
                <li>✓ Telegram support</li>
              </ul>
              <motion.a
                href="https://t.me/upgenie_bot"
                className="btn-secondary btn-block"
                whileHover={{ scale: 1.02 }}
              >
                Start Free Trial
              </motion.a>
            </motion.div>

            <motion.div
              className="pricing-card featured"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="pricing-badge">Most Popular</div>
              <div className="pricing-header">
                <h3>Professional</h3>
                <div className="pricing-price">
                  <span className="price-amount">$9.99</span>
                  <span className="price-period">/month</span>
                </div>
                <div className="trial-badge">14-day free trial</div>
                <p className="pricing-description">Everything in Basic + AI-powered analysis and automation</p>
              </div>
              <ul className="pricing-features">
                <li>✓ Everything in Basic</li>
                <li>✓ AI client history analysis</li>
                <li>✓ Competitor intelligence</li>
                <li>✓ Deep AI chat with project data</li>
                <li>✓ AI proposal generator</li>
                <li>✓ Priority support</li>
                <li>✓ Advanced analytics dashboard</li>
              </ul>
              <motion.a
                href="https://t.me/upgenie_bot"
                className="btn-primary btn-block"
                whileHover={{ scale: 1.02 }}
              >
                Start Free Trial
              </motion.a>
            </motion.div>
          </div>

          {/* Streams Comparison */}
          <motion.div
            className="streams-comparison-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="section-title">Two Powerful Streams</h2>
            <div className="streams-comparison">
              <div className="stream-comparison-card">
                <h3>Basic Plan - Notification Stream</h3>
                <div className="stream-steps">
                  <div className="stream-step">
                    <div className="step-number">1</div>
                    <div className="step-content">
                      <h4>Set Up Your Feeds</h4>
                      <p>Configure job feeds with your preferred filters</p>
                    </div>
                  </div>
                  <div className="stream-step">
                    <div className="step-number">2</div>
                    <div className="step-content">
                      <h4>Get Instant Notifications</h4>
                      <p>Receive real-time alerts when new jobs are posted</p>
                    </div>
                  </div>
                  <div className="stream-step">
                    <div className="step-number">3</div>
                    <div className="step-content">
                      <h4>Access Platform Insights</h4>
                      <p>View comprehensive data about jobs on the platform</p>
                    </div>
                  </div>
                  <div className="stream-step">
                    <div className="step-number">4</div>
                    <div className="step-content">
                      <h4>Export to Docs/Notion</h4>
                      <p>Collect and organize all jobs in your workspace</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="stream-comparison-card professional">
                <h3>Professional Plan - AI Analysis Stream</h3>
                <div className="stream-steps">
                  <div className="stream-step">
                    <div className="step-number">1</div>
                    <div className="step-content">
                      <h4>Everything in Basic</h4>
                      <p>All notification features plus advanced capabilities</p>
                    </div>
                  </div>
                  <div className="stream-step">
                    <div className="step-number">2</div>
                    <div className="step-content">
                      <h4>Immediate AI Analysis</h4>
                      <p>Get instant AI reports on client history and competitors</p>
                    </div>
                  </div>
                  <div className="stream-step">
                    <div className="step-number">3</div>
                    <div className="step-content">
                      <h4>Deep AI Chat</h4>
                      <p>Chat with AI about client's past projects and competitors</p>
                    </div>
                  </div>
                  <div className="stream-step">
                    <div className="step-number">4</div>
                    <div className="step-content">
                      <h4>AI Proposal Generator</h4>
                      <p>Generate winning proposals tailored to each job</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Comparison Table */}
          <motion.div
            className="comparison-table"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3>Feature Comparison</h3>
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Basic</th>
                  <th>Professional</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Instant Job Notifications', basic: true, pro: true },
                  { feature: 'Advanced Filtering', basic: true, pro: true },
                  { feature: 'Export to Docs/Notion', basic: true, pro: true },
                  { feature: 'Platform Insights', basic: true, pro: true },
                  { feature: 'AI Client Analysis', basic: false, pro: true },
                  { feature: 'Competitor Intelligence', basic: false, pro: true },
                  { feature: 'Deep AI Chat', basic: false, pro: true },
                  { feature: 'AI Proposal Generator', basic: false, pro: true },
                  { feature: 'Priority Support', basic: false, pro: true },
                  { feature: 'Advanced Analytics', basic: false, pro: true },
                ].map((row, index) => (
                  <tr key={index}>
                    <td>{row.feature}</td>
                    <td>{row.basic ? '✓' : '—'}</td>
                    <td className="pro-cell">{row.pro ? '✓' : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Pricing

