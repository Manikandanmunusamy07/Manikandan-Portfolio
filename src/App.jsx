// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import profileImage from './assets/manikandan-photo.png';
import './index.css';

// IMPORT YOUR PROJECT IMAGES HERE (Change filenames to match yours!)
import project1Img from './assets/convertly-mockup.png'; 
import project2Img from './assets/faisal-mockup.png';
import project3Img from './assets/vsquare-mockup.png';
import { motion } from 'framer-motion';

// --- FRAMER MOTION VARIANTS ---
const skillsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const skillItemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 12
    }
  },
};

const orbitSkills = [
  { name: "REACT.JS", type: "img", src: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg", desc: "Building interactive, high-performance user interfaces with component-based architecture." },
  { name: "VITE", type: "img", src: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Vitejs-logo.svg", desc: "Next-generation front-end tooling for lightning-fast development and optimized builds." },
  { name: "REACT ROUTER", type: "svg", icon: "Route", desc: "Implementing dynamic, seamless multi-page navigation within single-page applications." },
  { name: "FRAMER MOTION", type: "svg", icon: "Framer", desc: "Crafting immersive, physics-based animations and stunning micro-interactions." },
  { name: "LENIS", type: "svg", icon: "Mouse", desc: "Creating buttery-smooth, native-feeling scroll experiences across all devices." },
  { name: "JAVASCRIPT", type: "img", src: "https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg", desc: "The core language of the web, empowering complex logic and dynamic content." },
  { name: "HTML5 & CSS3", type: "img", src: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg", desc: "Structuring and styling pixel-perfect, accessible, and responsive web layouts." },
  { name: "C LANGUAGE", type: "svg", icon: "CLang", desc: "Strong foundational programming skills focusing on memory management and algorithms." },
  { name: "PHP & MySQL", type: "svg", icon: "Database", desc: "Developing robust back-end systems, server-side logic, and secure database architecture." },
  { name: "REST APIs", type: "svg", icon: "Network", desc: "Connecting scalable front-end applications with secure and efficient back-end services." },
  { name: "GITHUB", type: "svg", icon: "Github", desc: "Version control, collaborative development, and continuous integration workflows." },
  { name: "LIGHTHOUSE", type: "svg", icon: "Gauge", desc: "Auditing and optimizing applications for maximum performance, SEO, and accessibility." }
];

const IconRenderer = ({ icon }) => {
  const svgProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "skill-svg-icon"
  };

  switch (icon) {
    case "Route":
      return (
        <svg {...svgProps}>
          <circle cx="6" cy="19" r="3"/>
          <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>
          <circle cx="18" cy="5" r="3"/>
        </svg>
      );
    case "Mouse":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="skill-svg-icon">
          <path d="M12 2C8.68629 2 6 4.68629 6 8V16C6 19.3137 8.68629 22 12 22C15.3137 22 18 19.3137 18 16V8C18 4.68629 15.3137 2 12 2Z" />
          <path d="M12 6V10" strokeWidth="3" />
        </svg>
      );
    case "Framer":
      return (
        <svg viewBox="0 0 14 21" fill="none" xmlns="http://www.w3.org/2000/svg" className="skill-svg-icon-filled">
          <path d="M0 0H14V7H7L0 0Z" fill="var(--dark-green)"/>
          <path d="M0 7H14V14H7L0 7Z" fill="var(--ribbon-green)"/>
          <path d="M0 14H7V21L0 14Z" fill="var(--dark-green)"/>
        </svg>
      );
    case "CLang":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="skill-svg-icon-filled">
          <circle cx="12" cy="12" r="10" fill="#00599C"/>
          <text x="12" y="16.5" fontSize="13" fontWeight="900" fill="white" textAnchor="middle" style={{fontFamily: 'sans-serif'}}>C</text>
        </svg>
      );
    case "Database":
      return (
        <svg {...svgProps}>
          <ellipse cx="12" cy="5" rx="9" ry="3"/>
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
        </svg>
      );
    case "Refresh":
      return (
        <svg {...svgProps}>
          <path d="M21 2v6h-6"/>
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8"/>
          <path d="M3 22v-6h6"/>
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>
        </svg>
      );
    case "Network":
      return (
        <svg {...svgProps}>
          <rect x="16" y="16" width="6" height="6" rx="1"/>
          <rect x="2" y="16" width="6" height="6" rx="1"/>
          <rect x="9" y="2" width="6" height="6" rx="1"/>
          <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/>
          <path d="M12 12V8"/>
        </svg>
      );
    case "Monitor":
      return (
        <svg {...svgProps}>
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <path d="M8 21h8"/>
          <path d="M12 17v4"/>
        </svg>
      );
    case "Gauge":
      return (
        <svg {...svgProps}>
          <path d="M3 12a9 9 0 1 1 18 0"/>
          <path d="M12 14l3-3"/>
          <circle cx="12" cy="14" r="2"/>
        </svg>
      );
    case "FileText":
      return (
        <svg {...svgProps}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <path d="M14 2v6h6"/>
          <path d="M16 13H8"/>
          <path d="M16 17H8"/>
          <path d="M10 9H8"/>
        </svg>
      );
    case "Github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="skill-svg-icon-filled">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      );
    default:
      return null;
  }
};

function App() {

  // --- SKILL ORBIT TIMER ---
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSkillIndex((prev) => (prev + 1) % orbitSkills.length);
    }, 4000); // Changes every 4 seconds
    return () => clearInterval(interval);
  }, []);
  const projectsData = [
    {
      id: '01',
      title: 'CONVERTLY DESIGN',
      category: 'AGENCY WEBSITE',
      desc: 'Official agency site built with React.js + Vite. Features Framer Motion transitions, Lenis smooth scroll, and fully responsive layout.',
      image: project1Img,
      link: 'https://convertlydesign.com'
    },
    {
      id: '02',
      title: 'DR. MOHAMED FAISAL',
      category: 'MEDICAL PORTFOLIO',
      desc: 'Medical portfolio with animated section reveals using Framer Motion and multi-page navigation via React Router, optimized for all devices.',
      image: project2Img,
      link: 'https://medfaisalz.in'
    },
    {
      id: '03',
      title: 'VSQUARE HOSPITALS',
      category: 'MULTISPECIALTY HOSPITAL',
      desc: 'Full-featured hospital site (React.js + Vite) with department listings, doctor profiles, and appointment info. SEO-friendly and WCAG-compliant.',
      image: project3Img,
      link: 'https://vsquarehospitals.com'
    }
  ];

  // --- STICKY SCROLL LOGIC ---
  const [activeProject, setActiveProject] = useState(0);
  const projectRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When a project image container crosses the 50% threshold on screen
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setActiveProject(index);
          }
        });
      },
      { threshold: 0.5 } // Triggers when at least 50% of the image is visible
    );

    projectRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);
  
  return (
    <div className="portfolio-wrapper">
      <nav className="navbar animate-nav">
        <div className="logo">Manikandan.</div>
        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#service" className="dropdown">
            SERVICE <span className="arrow-down"></span>
          </a>
          <a href="#project">PROJECT</a>
        </div>
        <a href="#contact" className="btn-start">
          GET STARTED
          <span className="arrow-right-circle">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </nav>

      <header className="hero-section">
        {/* Layer 1: Massive Background Text with fade-in */}
        <h1 className="hero-bg-text animate-bg-text">Manikandan</h1>

        {/* Layer 2: The Green Ribbon and Animated Main Text */}
        <div className="title-ribbon-container">
          <div className="title-ribbon animate-ribbon"></div>
          {/* Typography Reveal Effect Wrapper */}
          <div className="typing-container">
            <h2 className="hero-main-title typing-effect">REACT DEVELOPER !</h2>
          </div>
        </div>

        {/* Layer 3: Your portrait with a premium float animation */}
        <div className="hero-image-container animate-image">
          <img src={profileImage} alt="Manikandan M" className="hero-image" />
          <div className="image-fade-bottom"></div>
        </div>
      </header>
      {/* --- ABOUT & STATS SECTION --- */}
      <section className="about-section" id="about">
        <div className="about-grid">

          {/* Left Column: Title */}
          <div className="about-left">
            <div className="section-label">
              <span className="label-line"></span> ABOUT ME
            </div>
            <h2 className="section-title">DESIGN WITH<br />IMPACT</h2>
          </div>

          {/* Right Column: Stats & Text */}
          <div className="about-right">
            <div className="stats-container">
              <div className="stat-box">
                <h3>6</h3>
                <p>Months Experience</p>
              </div>
              <div className="stat-box">
                <h3>5+</h3>
                <p>Live Projects</p>
              </div>
              <div className="stat-box">
                <h3>5+</h3>
                <p>Satisfied Clients</p>
              </div>
            </div>

            <div className="about-text">
              <p>
                I am a React Front-End Developer with hands-on internship experience building and deploying live production websites at Convertly Design Studio. I specialize in crafting high-performance, pixel-perfect web applications using React.js, Vite, Framer Motion, and Lenis.
              </p>
              <p>
                Currently pursuing a Master of Computer Applications (MCA) with a strong full-stack foundation in JavaScript and MySQL. My goal is to blend clean, maintainable code with modern UI/UX principles to deliver engaging digital experiences that empower users.
              </p>
            </div>

            {/* Reusing our awesome button style from the Navbar! */}
            <a href="#more" className="btn-start">
              READ MORE
              <span className="arrow-right-circle">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* --- Infinite Scrolling Tech Logos --- */}
       {/* --- Infinite Scrolling Tech Logos --- */}
        <div className="marquee-wrapper">
          <h3 className="marquee-title">PLATFORMS I WORK WITH</h3>
          <div className="marquee-container">
            <div className="marquee-content">
              {/* Logo Set 1 */}
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="React" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg" alt="HTML5" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg" alt="CSS3" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg" alt="JavaScript" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/f1/Vitejs-logo.svg" alt="Vite" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" alt="VS Code" />
              </div>
              <div className="tech-logo github-logo">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>

              {/* Logo Set 2 (Exact Duplicate for seamless looping) */}
               <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="React" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg" alt="HTML5" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg" alt="CSS3" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg" alt="JavaScript" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/f1/Vitejs-logo.svg" alt="Vite" />
              </div>
              <div className="tech-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" alt="VS Code" />
              </div>
              <div className="tech-logo github-logo">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* --- SERVICES SECTION --- */}
      <section className="services-section" id="service">
        <div className="services-header">
          <div className="section-label">
            <span className="label-line"></span> OUR SERVICES
          </div>
          <div className="services-title-row">
            <h2 className="section-title">FRONT-END<br />DEVELOPMENT</h2>
            <p className="services-subtitle">
              Creative and technical digital services designed to build robust, interactive web applications and grow your online presence.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {/* Service Card 1 */}
          <div className="service-card">
            <div className="service-icon premium-svg">
              {/* Web Development Icon (Screen with Code) */}
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
                <polyline points="10 9 7 12 10 15"></polyline>
                <polyline points="14 9 17 12 14 15"></polyline>
              </svg>
            </div>
            <h3>WEB APP<br/>DEVELOPMENT</h3>
            <p>Building and deploying live production websites using React.js and Vite within a highly optimized environment.</p>
          </div>
          
          {/* Service Card 2 */}
          <div className="service-card">
            <div className="service-icon premium-svg">
              {/* Interactive UI & Animations Icon (Dynamic Layers) */}
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 12 12 17 22 12"></polyline>
                <polyline points="2 17 12 22 22 17"></polyline>
              </svg>
            </div>
            <h3>INTERACTIVE UI<br/>& ANIMATIONS</h3>
            <p>Implementing smooth animations and scroll effects using Framer Motion and Lenis achieving 60fps performance.</p>
          </div>

          {/* Service Card 3 */}
          <div className="service-card">
            <div className="service-icon premium-svg">
              {/* Responsive Web Design Icon (Desktop & Mobile) */}
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <rect x="14" y="11" width="8" height="10" rx="1" ry="1"></rect>
              </svg>
            </div>
            <h3>RESPONSIVE<br/>WEB DESIGN</h3>
            <p>Developed responsive mobile-first layouts with React Router ensuring cross-browser compatibility.</p>
          </div>
        </div>

        <div className="services-footer">
          <span className="digital-tag">DIGITAL SERVICES</span>
          <a href="#more-services" className="btn-start btn-service">
            SEE ALL SERVICES 
            <span className="arrow-right-circle">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </section>
      {/* --- PROJECTS SECTION (Sticky Scroll) --- */}
      <section className="projects-section" id="project">
        <div className="projects-container">
          
          {/* LEFT SIDE: Sticky Content */}
          <div className="projects-left">
            <div className="section-label">
              <span className="label-line"></span> OUR PROJECT
            </div>
            <h2 className="section-title">PROJECTS THAT<br />INSPIRE</h2>
            
            {/* Dynamic Content based on scroll state */}
            <div className="sticky-project-details">
              <div className="project-number-display animate-slide-up" key={projectsData[activeProject].id}>
                {projectsData[activeProject].id}
              </div>
              <div className="project-text-display animate-fade-in" key={projectsData[activeProject].title}>
                <span className="project-category">{projectsData[activeProject].category}</span>
                <h3 className="active-project-title">{projectsData[activeProject].title}</h3>
                <p className="active-project-desc">{projectsData[activeProject].desc}</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Scrolling Images */}
          {/* RIGHT SIDE: Scrolling Images */}
          <div className="projects-right">
            {projectsData.map((proj, index) => (
              <div 
                key={proj.id} 
                className="project-image-wrapper"
                data-index={index}
                ref={(el) => (projectRefs.current[index] = el)}
              >
                {/* --- NEW: MOBILE TEXT (Hidden on Desktop) --- */}
                <div className="mobile-project-details">
                  <div className="project-number-display">{proj.id}</div>
                  <span className="project-category">{proj.category}</span>
                  <h3 className="active-project-title">{proj.title}</h3>
                  <p className="active-project-desc">{proj.desc}</p>
                </div>

                {/* The Image */}
                <div className="mockup-container">
                  <img src={proj.image} alt={proj.title} className="project-image" />
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>
      {/* --- SKILLS SECTION --- */}
      <section className="skills-section" id="skills">
        <div className="skills-header">
          <div className="section-label center-label">
            <span className="label-line"></span> MY SKILLS <span className="label-line"></span>
          </div>
          <h2 className="section-title text-center">TECHNICAL ARSENAL</h2>
        </div>

        <div className="orbit-section-container">
          {/* THE ROTATING ORBIT (Moved to top so it stays behind the text) */}
          <div className="orbit-circle">
            {orbitSkills.map((skill, idx) => {
              const angle = (360 / orbitSkills.length) * idx;
              return (
                <div 
                  key={idx} 
                  className={`orbit-item-wrapper ${idx === activeSkillIndex ? 'active-orbit-item' : ''}`}
                  style={{ '--angle': `${angle}deg` }}
                >
                  <div className="orbit-item">
                    <div className="orbit-icon-container">
                      {skill.type === 'img' ? (
                        <img src={skill.src} alt={skill.name} />
                      ) : (
                        <IconRenderer icon={skill.icon} />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CENTER FOCAL POINT (Now positioned Side-by-Side!) */}
          <div className="orbit-center" key={activeSkillIndex}>
            <div className="orbit-center-icon animate-glow-fade">
              {orbitSkills[activeSkillIndex].type === 'img' ? (
                <img src={orbitSkills[activeSkillIndex].src} alt={orbitSkills[activeSkillIndex].name} />
              ) : (
                <IconRenderer icon={orbitSkills[activeSkillIndex].icon} />
              )}
            </div>
            <div className="orbit-center-text animate-glow-fade">
              <h3>{orbitSkills[activeSkillIndex].name}</h3>
              <p>{orbitSkills[activeSkillIndex].desc}</p>
            </div>
          </div>
        </div>
      </section>
    </div>


  );
}


export default App;