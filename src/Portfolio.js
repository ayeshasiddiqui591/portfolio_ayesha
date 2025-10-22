import React, { useState, useEffect } from 'react';


const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = {
    languages: ['C/C++', 'Java', 'Python', 'JavaScript', 'SQL'],
    frameworks: ['ReactJS', 'Flask', 'Firebase', 'HTML', 'CSS'],
    aiml: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Neural Networks'],
    genai: ['RAG', 'LangChain', 'Hugging Face', 'Fine Tuning', 'QLoRA']
  };

  const projects = [
    {
      title: 'BlogGenie',
      tech: 'React, Flask, LLaMA, Gemini, Tavily API',
      description: 'AI blog platform generating content in 30 seconds with automated publishing workflows and multi-language support.',
      highlights: ['8+ languages', '10s auto-save', 'Real-time analytics']
    },
    {
      title: 'AI Portfolio Builder',
      tech: 'ReactJS, Python, Flask, Gemini API',
      description: 'Auto-generates developer portfolios by parsing resumes and GitHub data with instant deployment.',
      highlights: ['5+ templates', '3-min deployment', 'Gemini AI integration']
    },
    {
      title: 'Far-E-Wala',
      tech: 'ReactJS, Firebase, Mapbox',
      description: 'Platform connecting local vendors with consumers using GPS technology for location-based services.',
      highlights: ['95% accuracy', '10+ categories', 'Real-time tracking']
    },
    {
      title: 'Korean Skin Analysis',
      tech: 'ReactJS, HTML, CSS',
      description: 'Skin analysis platform with personalized color palette recommendations and virtual try-on features.',
      highlights: ['5s processing', '4 seasonal palettes', '20+ shades']
    }
  ];

  const experience = {
    company: 'Study League IT Solutions',
    role: 'Software Developer Intern',
    period: 'June 2022 – August 2022',
    achievements: [
      'Built real-time financial monitoring dashboard with WebSockets',
      'Implemented anomaly detection reducing manual auditing by 80%',
      'Developed automated reporting engine saving 15+ hours weekly'
    ]
  };

  const achievements = [
    '🏆 2nd Runner-Up at VISTA 2025 Hackathon, TCET',
    '🥇 First Prize - State Level Technical Paper on Robotics (2022)',
    '🥇 First Prize - MECH STORM Paper Presentation (2023)',
    '🏅 Top 20 Finalist - Webathon (200 participants, 2024)'
  ];

  return (
    <div className="portfolio">
      <div 
        className="cursor-glow" 
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      />

      <nav className="navbar">
        <div className="nav-brand">
          <span className="brand-text">AS</span>
        </div>
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <a href="#hero" onClick={() => setActiveSection('hero')}>Home</a>
          <a href="#about" onClick={() => setActiveSection('about')}>About</a>
          <a href="#projects" onClick={() => setActiveSection('projects')}>Projects</a>
          <a href="#contact" onClick={() => setActiveSection('contact')}>Contact</a>
        </div>
        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <section id="hero" className="hero-section">
        <div className="hero-content">
          <div className="hero-tag">Software Engineer & AI Enthusiast</div>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Ayesha Siddiqui</span>
          </h1>
          <p className="hero-subtitle">
            Crafting intelligent solutions with AI/ML & Full-Stack Development
          </p>
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-number">8.91</div>
              <div className="stat-label">CGPA</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">10+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4</div>
              <div className="stat-label">Awards</div>
            </div>
          </div>
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-secondary">Get in Touch</a>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="floating-card card-1">
            <span>🤖</span>
            <p>AI/ML</p>
          </div>
          <div className="floating-card card-2">
            <span>⚛️</span>
            <p>React</p>
          </div>
          <div className="floating-card card-3">
            <span>🐍</span>
            <p>Python</p>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div className="about-card">
              <div className="card-icon">🎓</div>
              <h3>Education</h3>
              <p><strong>Sardar Patel Institute of Technology</strong></p>
              <p>B.Tech in Computer Science (Data Science)</p>
              <p>CGPA: 8.91 | Expected 2026</p>
            </div>
            <div className="about-card">
              <div className="card-icon">💼</div>
              <h3>Experience</h3>
              <p><strong>{experience.role}</strong></p>
              <p>{experience.company}</p>
              <p>{experience.period}</p>
            </div>
            <div className="about-card">
              <div className="card-icon">🏆</div>
              <h3>Certifications</h3>
              <p>LLM Engineering: Master AI & Agents</p>
              <p>Machine Learning Bootcamp</p>
              <p>By Krish Naik & Udemy</p>
            </div>
          </div>

          <div className="skills-section">
            <h3 className="skills-title">Technical Arsenal</h3>
            <div className="skills-grid">
              <div className="skill-category">
                <h4>Languages</h4>
                <div className="skill-tags">
                  {skills.languages.map((skill, i) => (
                    <span key={i} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skill-category">
                <h4>Frameworks & Tools</h4>
                <div className="skill-tags">
                  {skills.frameworks.map((skill, i) => (
                    <span key={i} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skill-category">
                <h4>AI & Machine Learning</h4>
                <div className="skill-tags">
                  {skills.aiml.map((skill, i) => (
                    <span key={i} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skill-category">
                <h4>GenAI Engineering</h4>
                <div className="skill-tags">
                  {skills.genai.map((skill, i) => (
                    <span key={i} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-number">0{index + 1}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-tech">{project.tech}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-highlights">
                  {project.highlights.map((highlight, i) => (
                    <span key={i} className="highlight-badge">{highlight}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="achievements-section">
            <h3 className="achievements-title">Achievements & Recognition</h3>
            <div className="achievements-list">
              {achievements.map((achievement, i) => (
                <div key={i} className="achievement-item">
                  <div className="achievement-dot"></div>
                  <p>{achievement}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-subtitle">
            Open to opportunities, collaborations, and conversations about AI & Software Development
          </p>
          <div className="contact-grid">
            <a href="mailto:ayeshasiddiqui591@gmail.com" className="contact-card">
              <div className="contact-icon">📧</div>
              <h4>Email</h4>
              <p>ayeshasiddiqui591@gmail.com</p>
            </a>
            <a href="tel:+917208647247" className="contact-card">
              <div className="contact-icon">📱</div>
              <h4>Phone</h4>
              <p>+91-7208647247</p>
            </a>
            <a href="#" className="contact-card">
              <div className="contact-icon">💼</div>
              <h4>LinkedIn</h4>
              <p>Connect with me</p>
            </a>
            <a href="#" className="contact-card">
              <div className="contact-icon">💻</div>
              <h4>GitHub</h4>
              <p>View my code</p>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Ayesha Siddiqui. Designed & Developed with ❤️</p>
      </footer>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #0a0a0a;
          color: #ffffff;
          overflow-x: hidden;
        }

        .portfolio {
          position: relative;
          min-height: 100vh;
        }

        .cursor-glow {
          position: fixed;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
          pointer-events: none;
          transform: translate(-50%, -50%);
          z-index: 1;
          transition: opacity 0.3s ease;
        }

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 5%;
          background: rgba(10, 10, 10, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 1000;
        }

        .nav-brand {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .brand-text {
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          color: #ffffff;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }

        .nav-links a:hover {
          color: #8b5cf6;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #8b5cf6, #ec4899);
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .menu-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
        }

        .menu-toggle span {
          width: 25px;
          height: 2px;
          background: #ffffff;
          transition: all 0.3s ease;
        }

        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 5% 4rem;
          z-index: 2;
        }

        .hero-content {
          max-width: 800px;
          text-align: center;
        }

        .hero-tag {
          display: inline-block;
          padding: 0.5rem 1.5rem;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.3);
          border-radius: 50px;
          font-size: 0.9rem;
          margin-bottom: 2rem;
          animation: fadeInUp 0.8s ease;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          line-height: 1.2;
          animation: fadeInUp 0.8s ease 0.2s both;
        }

        .gradient-text {
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.3rem;
          color: #a0a0a0;
          margin-bottom: 3rem;
          animation: fadeInUp 0.8s ease 0.4s both;
        }

        .hero-stats {
          display: flex;
          gap: 2rem;
          justify-content: center;
          margin-bottom: 3rem;
          animation: fadeInUp 0.8s ease 0.6s both;
        }

        .stat-card {
          padding: 1.5rem 2rem;
          background: rgba(139, 92, 246, 0.05);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 15px;
          transition: transform 0.3s ease, background 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          background: rgba(139, 92, 246, 0.1);
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #a0a0a0;
          margin-top: 0.5rem;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          animation: fadeInUp 0.8s ease 0.8s both;
        }

        .btn-primary, .btn-secondary {
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 1rem;
        }

        .btn-primary {
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          color: #ffffff;
          border: none;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
        }

        .btn-secondary {
          background: transparent;
          color: #ffffff;
          border: 2px solid #8b5cf6;
        }

        .btn-secondary:hover {
          background: rgba(139, 92, 246, 0.1);
          transform: translateY(-3px);
        }

        .hero-decoration {
          position: absolute;
          top: 50%;
          right: 10%;
          transform: translateY(-50%);
        }

        .floating-card {
          position: absolute;
          padding: 1.5rem;
          background: rgba(139, 92, 246, 0.05);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          text-align: center;
          animation: float 3s ease-in-out infinite;
        }

        .floating-card span {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .floating-card p {
          font-size: 0.9rem;
          color: #a0a0a0;
        }

        .card-1 {
          top: -50px;
          right: 0;
          animation-delay: 0s;
        }

        .card-2 {
          top: 100px;
          right: 150px;
          animation-delay: 1s;
        }

        .card-3 {
          top: 250px;
          right: 50px;
          animation-delay: 2s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 5%;
        }

        .section-title {
          font-size: 3rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 4rem;
          background: linear-gradient(135deg, #ffffff 0%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-section {
          padding: 6rem 0;
          position: relative;
          z-index: 2;
        }

        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .about-card {
          padding: 2.5rem;
          background: rgba(139, 92, 246, 0.03);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 20px;
          transition: all 0.3s ease;
        }

        .about-card:hover {
          transform: translateY(-10px);
          background: rgba(139, 92, 246, 0.08);
          box-shadow: 0 15px 40px rgba(139, 92, 246, 0.2);
        }

        .card-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }

        .about-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #8b5cf6;
        }

        .about-card p {
          color: #a0a0a0;
          line-height: 1.6;
          margin-bottom: 0.5rem;
        }

        .about-card strong {
          color: #ffffff;
        }

        .skills-section {
          margin-top: 4rem;
        }

        .skills-title {
          font-size: 2rem;
          margin-bottom: 2rem;
          text-align: center;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .skill-category h4 {
          font-size: 1.2rem;
          margin-bottom: 1rem;
          color: #8b5cf6;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .skill-tag {
          padding: 0.6rem 1.2rem;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.3);
          border-radius: 50px;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .skill-tag:hover {
          background: rgba(139, 92, 246, 0.2);
          transform: translateY(-3px);
        }

        .projects-section {
          padding: 6rem 0;
          position: relative;
          z-index: 2;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .project-card {
          padding: 2.5rem;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 20px;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .project-card:hover::before {
          opacity: 1;
        }

        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 50px rgba(139, 92, 246, 0.3);
        }

        .project-number {
          font-size: 4rem;
          font-weight: 900;
          color: rgba(139, 92, 246, 0.1);
          position: absolute;
          top: 1rem;
          right: 1rem;
        }

        .project-title {
          font-size: 1.8rem;
          margin-bottom: 0.8rem;
          position: relative;
          z-index: 1;
        }

        .project-tech {
          color: #8b5cf6;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          position: relative;
          z-index: 1;
        }

        .project-description {
          color: #a0a0a0;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .project-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          position: relative;
          z-index: 1;
        }

        .highlight-badge {
          padding: 0.4rem 1rem;
          background: rgba(139, 92, 246, 0.2);
          border-radius: 50px;
          font-size: 0.85rem;
          color: #ffffff;
        }

        .achievements-section {
          margin-top: 4rem;
          padding: 3rem;
          background: rgba(139, 92, 246, 0.03);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 20px;
        }

        .achievements-title {
          font-size: 2rem;
          margin-bottom: 2rem;
          text-align: center;
        }

        .achievements-list {
          display: grid;
          gap: 1.5rem;
        }

        .achievement-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          background: rgba(139, 92, 246, 0.05);
          border-radius: 15px;
          transition: all 0.3s ease;
        }

        .achievement-item:hover {
          background: rgba(139, 92, 246, 0.1);
          transform: translateX(10px);
        }

        .achievement-dot {
          width: 12px;
          height: 12px;
          background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
          border-radius: 50%;
          flex-shrink: 0;
        }

        .achievement-item p {
          color: #ffffff;
          line-height: 1.6;
        }

        .contact-section {
          padding: 6rem 0;
          position: relative;
          z-index: 2;
        }

        .contact-subtitle {
          text-align: center;
          font-size: 1.2rem;
          color: #a0a0a0;
          margin-bottom: 3rem;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .contact-card {
          padding: 2.5rem;
          background: rgba(139, 92, 246, 0.05);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 20px;
          text-align: center;
          text-decoration: none;
          color: inherit;
          transition: all 0.3s ease;
        }

        .contact-card:hover {
          transform: translateY(-10px);
          background: rgba(139, 92, 246, 0.1);
          box-shadow: 0 15px 40px rgba(139, 92, 246, 0.3);
        }

        .contact-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .contact-card h4 {
          font-size: 1.3rem;
          margin-bottom: 0.8rem;
          color: #8b5cf6;
        }

        .contact-card p {
          color: #a0a0a0;
        }

        .footer {
          padding: 2rem 0;
          text-align: center;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          color: #a0a0a0;
        }

        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: rgba(10, 10, 10, 0.95);
            backdrop-filter: blur(10px);
            flex-direction: column;
            padding: 2rem;
            gap: 1rem;
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.3s ease;
          }

          .nav-links.active {
            transform: translateY(0);
            opacity: 1;
          }

          .menu-toggle {
            display: flex;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1rem;
          }

          .hero-stats {
            flex-direction: column;
            gap: 1rem;
          }

          .hero-decoration {
            display: none;
          }

          .hero-cta {
            flex-direction: column;
          }

          .btn-primary, .btn-secondary {
            width: 100%;
          }

          .section-title {
            font-size: 2rem;
          }

          .about-grid {
            grid-template-columns: 1fr;
          }

          .skills-grid {
            grid-template-columns: 1fr;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .contact-grid {
            grid-template-columns: 1fr;
          }

          .floating-card {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }

          .stat-card {
            padding: 1rem 1.5rem;
          }

          .stat-number {
            font-size: 1.5rem;
          }

          .project-card {
            padding: 1.5rem;
          }

          .project-number {
            font-size: 3rem;
          }

          .project-title {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;