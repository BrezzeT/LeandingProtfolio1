import React from 'react';
import { motion } from 'framer-motion';
import './App.css';

function App() {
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

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">NextLevel.</div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="btn-primary">Get Started</button>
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
              <button className="btn-primary" style={{ fontSize: '1.2rem', padding: '15px 30px' }}>
                Start Free Trial
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Abstract Background Element */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(100,108,255,0.15) 0%, rgba(0,0,0,0) 70%)',
          zIndex: -1,
          pointerEvents: 'none'
        }}></div>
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
                className="feature-card"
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
