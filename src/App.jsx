import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className={`navbar ${isMobileMenuOpen ? 'mobile-nav-active' : ''}`}>
        <div className="nav-container">
          <div className="logo">NextLevel.</div>

          <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            {isMobileMenuOpen && (
              <button className="btn-primary mobile-btn" onClick={() => setIsMobileMenuOpen(false)}>Get Started</button>
            )}
          </div>

          <div className="nav-actions">
            <button className="btn-primary desktop-btn">Get Started</button>
            <button className={`hamburger ${isMobileMenuOpen ? 'is-active' : ''}`} onClick={toggleMobileMenu} aria-label="Menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 variants={fadeInUp}>
              Scale Your Business <br />
              <span>To The Next Level</span>
            </motion.h1>
            <motion.p variants={fadeInUp}>
              The ultimate platform for modern startups. Build, launch, and grow with our comprehensive toolset designed for success.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <button className="btn-primary hero-btn">
                Start Free Trial
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Abstract Background Element */}
        <div className="hero-glow"></div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3>10k+</h3>
              <p>Active Users</p>
            </motion.div>
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3>500+</h3>
              <p>Components</p>
            </motion.div>
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3>99.9%</h3>
              <p>Uptime</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Why Choose Us
          </motion.h2>

          <div className="features-grid">
            {[
              {
                title: "Analytics First",
                desc: "Get deep insights into your business performance with our advanced analytics dashboard.",
                icon: "📊"
              },
              {
                title: "Global Scale",
                desc: "Deploy your application worldwide with a single click. We handle the infrastructure.",
                icon: "🌍"
              },
              {
                title: "Secure by Design",
                desc: "Enterprise-grade security features included in every plan to keep your data safe.",
                icon: "🔒"
              }
            ].map((feature, i) => (
              <motion.div
                className={`feature-card card-${i}`}
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2024 NextLevel Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
