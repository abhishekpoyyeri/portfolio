import React, { useState, useEffect } from 'react';
import './App.css'; // Import the CSS file

const Portfolio = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handle Navbar Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Scroll Animations (Intersection Observer)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="portfolio-container">
      {/* Glow Background */}
      <div className="glow-blob"></div>

      {/* Navigation */}
      <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
        <div className="logo">portfolio</div>

        <div className="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
          <li><a href="#skills" onClick={() => setIsMenuOpen(false)}>Stack</a></li>
          <li><a href="#projects" onClick={() => setIsMenuOpen(false)}>Work</a></li>
          <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="about">
        <div className="hidden">
          <h2>Hello, I'm Abhishek</h2>
          <h1>Creative <br />Developer.</h1>
          <p>I blend electronics logic with aesthetic design to build immersive web experiences and intelligent models.</p>
          <a href="#projects" className="btn">View My Work</a>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <h2 className="section-title hidden">My Stack</h2>
        <div className="skills-wrapper hidden">
          {['Python', 'Java', 'C/C++', 'React', 'JavaScript', 'UI/UX', 'YOLOv5'].map((skill) => (
            <div key={skill} className="skill-chip">{skill}</div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <h2 className="section-title hidden">Selected Works</h2>
        <div className="projects-grid">
          
          {/* Project 1 */}
          <div className="card hidden">
            <h3>Sign Language Detector</h3>
            <p>A Computer Vision project leveraging YOLOv5 to detect sign language gestures in real-time via webcam inputs.</p>
            <a href="https://github.com/abhishekpoyyeri/sign-language" className="card-link" target="_blank" rel="noopener noreferrer">View Code &rarr;</a>
          </div>

          {/* Project 2 */}
          <div className="card hidden">
            <h3>road-sign-detector</h3>
            <p>A machine learning project for detecting and classifying road signs using image recognition techniques.</p>
            <a href="https://github.com/abhishekpoyyeri/road-sign-detector" className="card-link" target="_blank" rel="noopener noreferrer">View Code &rarr;</a>
          </div>

          {/* Project 3 */}
          <div className="card hidden">
            <h3>studentzbangalor</h3>
            <p>A platform which helps students in bangalore in all kind of needs.</p>
            <a href="https://studentzbangalor.vercel.app/" className="card-link" target="_blank" rel="noopener noreferrer">View website &rarr;</a>
          </div>

           {/* Project 4 */}
          <div className="card hidden">
            <h3>My os</h3>
            <p>This is an oprating system made using assembly and c languages to learn more about  System architecture and Operating system </p>
            <a href="https://github.com/abhishekpoyyeri/os" className="card-link" target="_blank" rel="noopener noreferrer">View Code &rarr;</a>
          </div>

           {/* Project 5 */}
          <div className="card hidden">
            <h3>Healthcare-Report-Explainer</h3>
            <p>Medical Imaging and Lab Report Explainer AI (Local Version).</p>
            <a href="https://github.com/abhishekpoyyeri/Healthcare-Report-Explainer" className="card-link" target="_blank" rel="noopener noreferrer">View Code &rarr;</a>
          </div>
          {/* Project 6 */}
          <div className="card hidden">
            <h3>nexora</h3>
            <p>Nexora - Smart Personal Finance & Expense Tracker.</p>
            <a href="https://github.com/abhishekpoyyeri/nexoraHackathon" className="card-link" target="_blank" rel="noopener noreferrer">View Code &rarr;</a>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ textAlign: 'center' }}>
        <h2 className="section-title hidden">Let's Connect</h2>
        <div className="hidden">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Ready to start a project? Send me an email.</p>
          <a href="mailto:abhishekpoyyeri@email.com" className="btn">Say Hello</a>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', fontSize: '0.8rem', borderTop: '1px solid var(--glass-border)' }}>
        <p>&copy; 2025 Abhishek. Built with code & creativity.</p>
      </footer>
    </div>
  );
};

export default Portfolio;