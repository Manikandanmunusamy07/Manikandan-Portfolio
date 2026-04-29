// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import profileImage from './assets/manikandan-photo.png';
import './index.css';

// IMPORT YOUR PROJECT IMAGES HERE (Change filenames to match yours!)
import project1Img from './assets/convertly-mockup.png'; 
import project2Img from './assets/faisal-mockup.png';
import project3Img from './assets/vsquare-mockup.png';
import { image, link } from 'framer-motion/client';
function App() {

  // --- PROJECT DATA ---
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
          <div className="projects-right">
            {projectsData.map((proj, index) => (
              <div 
                key={proj.id} 
                className="project-image-wrapper"
                data-index={index}
                ref={(el) => (projectRefs.current[index] = el)}
              >
                <div className="mockup-container">
                  <img src={proj.image} alt={proj.title} className="project-image" />
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>
    </div>


  );
}


export default App;