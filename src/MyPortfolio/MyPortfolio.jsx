import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Briefcase, GraduationCap, Rocket, Menu, X, Send, Download, Layers, Server, Cloud } from 'lucide-react';
import "./myportfolio.css";
import { toast } from "react-toastify";
import emailjs from '@emailjs/browser';
import PersonalProjects from '../PersonalProjects/PersonalProjects';
import PersonalChatbot from '../Personalchatbot/Personalchatbot';
import ShapeGridBackground from '../Effects/ShapeGridBackground';
import CursorEffect from '../Effects/CursorEffect';
import ClickSpark from '../Effects/ClickSpark';
import { Spotlight, ScrollReveal, ScrollProgress } from '../Effects/Helpers';
import { GlyphLottery, LuminousType } from '../Effects/TextEffects';
import { experienceLabel } from '../utils/experience';
import '../theme/theme.css';


const MyPortfolio = () => {
  // const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    subject: '', 
    description: ''
  });
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      // setScrollY(window.scrollY);

      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, section) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const EMAILJS_SERVICE_ID = 'service_601xgns';      // From EmailJS dashboard
  const EMAILJS_PUBLIC_KEY = 'EvbYF4NbsZxLWe5Me';      // From EmailJS dashboard
  const EMAILJS_TEMPLATE_ID = 'template_e2gmjpe';    // From EmailJS dashboard
  const EMAILJS_THANKS_TEMPLATE_ID = 'template_rmlqiud';    // From EmailJS dashboard

  //  const handleFormSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   try {
  //     // Send email using EmailJS
  //     const result = await emailjs.send(
  //       EMAILJS_SERVICE_ID,
  //       EMAILJS_TEMPLATE_ID,
  //       {
  //         from_email: formData.email,      // Sender's email
  //         subject: formData.subject,        // Email subject
  //         message: formData.description,    // Email message/description
  //         to_email: 'sanketfulzelek6@gmail.com' // Your Gmail (recipient)
  //       },
  //       EMAILJS_PUBLIC_KEY
  //     );

  //     toast.success('Email sent successfully!');

  //     // Reset form on success
  //     setFormData({ email: '', subject: '', description: '' });

  //   } catch (error) {
  //     console.error('Error sending email:', error);
  //     toast.error('Failed to send email. Please try again.');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1️⃣ Send main message to yourself
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_email: formData.email,      // Sender's email
          subject: formData.subject,        // Email subject
          message: formData.description,    // Email message/description
          to_email: 'sanketfulzelek6@gmail.com' // Your Gmail
        },
        EMAILJS_PUBLIC_KEY
      );

      // 2️⃣ Send automated "thank you" reply to sender
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_THANKS_TEMPLATE_ID,
        {
          from_email: 'sanketfulzelek6@gmail.com', // Your email for the reply
          to_email: formData.email,                // Sender's email
          sender_email: formData.email               // Sender's email
        },
        EMAILJS_PUBLIC_KEY
      );

      toast.success('Email sent successfully!');
      setFormData({ email: '', subject: '', description: '' });

    } catch (error) {
      console.error('Error sending email:', error);
      toast.error('Failed to send email. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  const skills = [
    'React.js', 'Next.js', 'TypeScript', 'Redux', 'JavaScript',
    'Tailwind CSS', 'Bootstrap', 'HTML/CSS', 'PWA', 'REST API', 'Git'
  ];

  const skillCategories = [
    {
      title: 'Frontend',
      blurb: 'Fast, responsive interfaces that stay easy to maintain.',
      icon: Layers,
      items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Redux', 'HTML/CSS', 'Tailwind CSS', 'Bootstrap', 'PWA']
    },
    {
      title: 'Backend & Integration',
      blurb: 'Connecting UIs to APIs and real-time services.',
      icon: Server,
      items: ['REST APIs', 'Socket (real-time)', 'MERN stack', 'Chatbot integration']
    },
    {
      title: 'Cloud, Tools & Practices',
      blurb: 'Shipping, scaling and keeping things quick.',
      icon: Cloud,
      items: ['AWS', 'CI/CD', 'Git', 'Performance optimization', 'SEO', 'Responsive design']
    }
  ];

  const RESUME_URL = '/Sanket_Fulzele_Resume.pdf';

  const experiences = [
    {
      company: 'Azul Arc',
      role: 'Software Developer',
      period: 'July 2026 – Present',
      location: 'Mumbai, Maharashtra',
      achievements: [
        'Building and shipping new features on CaseHub, a live production product, within its established architecture and standards',
        'Diagnosing and fixing bugs across the platform, keeping the product stable and reliable for everyday users',
        'Owning ongoing enhancements and refinements, and verifying changes on staging against acceptance criteria before they reach release'
      ]
    },
    {
      company: 'Paramaya Technology Services Pvt Ltd',
      role: 'Software Engineer 1',
      period: 'September 2024 – June 2026',
      location: 'Nagpur, Maharashtra',
      achievements: [
        'Developed a React TypeScript website from scratch, designing the entire component architecture',
        'Led the UI/UX implementation, ensuring a responsive and visually appealing user experience',
        'Collaborated closely with the development team to integrate front-end components with backend APIs'
      ]
    },
    {
      company: 'TechnoBase IT Solutions Pvt Ltd',
      role: 'Software Engineer 1',
      period: 'June 2023 – September 2024',
      location: 'Nagpur, Maharashtra',
      achievements: [
        'Created multiple common components utilized across the project',
        'Deployed a technology stack with Chatbot, Socket and AWS, reducing operational downtime by 35%',
        'Redesigned and optimized multiple websites, improving performance by 30%'
      ]
    },
    {
      company: 'TrickySys IT Solutions',
      role: 'Software Engineer 1',
      period: 'May 2022 – June 2023',
      location: 'Nagpur, Maharashtra',
      achievements: [
        'Initiated a Hotel Booking website using the MERN stack',
        'Translated business requirements into technical specifications',
        'Enhanced user experience and functionality with React.js and Tailwind CSS'
      ]
    }
  ];

  const projects = [
    {
      name: 'Paramaya Website',
      tech: ['React.js', 'Redux', 'TypeScript', 'React Bootstrap'],
      description: 'Developed company website with scalable UI architecture and custom reusable components that dynamically render pages based on JSON data.'
    },
    {
      name: 'EzeeDesk',
      tech: ['Next.js', 'Redux', 'React Bootstrap'],
      description: 'Implemented Chatbots, Multi-Language Translation, and real-time notifications using Socket.'
    },
    {
      name: 'Grant Thornton CMS',
      tech: ['Next.js', 'Redux'],
      description: 'Partnered with legal experts to integrate industry-specific compliance standards into an advanced Compliance Management System.'
    },
    {
      name: 'DSP HRMS Portal',
      tech: ['Next.js', 'Redux', 'AWS'],
      description: 'Deployed comprehensive HRMS portal for DSP Mutual Fund, decreasing employee onboarding time by 60%.'
    },
    {
      name: 'MyResorts.in',
      tech: ['React.js', 'Redux'],
      description: 'Constructed Resort booking feature with admin-managed vendor section and complex pricing calculations.',
      link: 'https://myresorts.in'
    },
    {
      name: 'Mahachai.in',
      tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      description: 'Crafted modern, high-performance website optimized for speed, increasing company sales by 25%.',
      link: 'https://mahachai.in'
    }
  ];

 

  return (
    <div className="portfolio">

        <ShapeGridBackground />
        <CursorEffect />
        <ClickSpark />
        <Spotlight />
        <ScrollReveal />
        <ScrollProgress />

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo"><img src="/logo.png" alt="Sanket Fulzele" /></div>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
            {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map(section => (
              <a
                key={section}
                href={`#${section}`}
                onClick={(e) => handleNavClick(e, section)}
                className={activeSection === section ? 'active' : ''}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            ))}
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="nav-resume">
              <Download size={16} />
              Resume
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-chip">
              <span className="hero-chip-dot"></span>
              <span className="shiny">Hi, I'm — based in Nagpur, India</span>
            </div>
            <h1 className="hero-name">
              <GlyphLottery text="Sanket" delay={100} />{' '}
              <GlyphLottery text="Fulzele" className="hero-name-accent" delay={350} colors={['#c7d2fe', '#a78bfa', '#f0abfc']} />
            </h1>
            <div className="hero-title">
              <span className="typing-text">Full Stack Developer</span>
            </div>
            <p className="hero-description">
              <LuminousType text={`${experienceLabel()} years of experience crafting exceptional web applications with React, Next.js, and modern technologies`} delay={1500} />
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                <Rocket size={20} />
                View Projects
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={20} />
                Get in Touch
              </a>
              <a href={RESUME_URL} download="Sanket_Fulzele_Resume.pdf" className="btn btn-secondary">
                <Download size={20} />
                Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills marquee */}
      <div className="skills-marquee" aria-hidden="true">
        <div className="mq-track">
          {[0, 1].map((n) => (
            <div key={n} style={{ display: 'flex' }}>
              {skills.map((skill) => (
                <span key={`${n}-${skill}`} className="mq-item">{skill}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
            <div className="title-underline"></div>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p className="about-lead">
                Full Stack Developer with {experienceLabel()} years of experience designing, building and optimizing
                fast, responsive web applications.
              </p>
              <p>
                I work mostly with React.js, Next.js, PWA and Redux, and I care about performance, scalability and SEO.
                I enjoy integrating REST APIs, shipping through CI/CD pipelines, and writing clean, maintainable code
                alongside cross-functional teams.
              </p>
              <div className="about-focus">
                {['Performance', 'Scalability', 'Responsive design', 'SEO', 'Clean code'].map((f) => (
                  <span key={f} className="about-focus-tag">{f}</span>
                ))}
              </div>
              <div className="about-stats">
                <div className="about-stat">
                  <strong>{experienceLabel()}</strong>
                  <span>Years of experience</span>
                </div>
                <div className="about-stat">
                  <strong>30%</strong>
                  <span>Faster sites after redesign</span>
                </div>
                <div className="about-stat">
                  <strong>35%</strong>
                  <span>Less operational downtime</span>
                </div>
              </div>
            </div>

            <aside className="about-profile">
              <div className="about-profile-top">
                <img src="/logo.png" alt="" className="about-avatar" />
                <div>
                  <h3>Sanket Fulzele</h3>
                  <p>Full Stack Developer</p>
                </div>
              </div>
              <div className="about-now">
                <span className="hero-chip-dot"></span>
                Building CaseHub at Azul Arc
              </div>
              <ul className="about-links">
                <li>
                  <span className="about-icon"><MapPin size={18} /></span>
                  <div><small>Location</small><span>Nagpur, Maharashtra</span></div>
                </li>
                <li>
                  <a href="mailto:sanketfulzelek6@gmail.com">
                    <span className="about-icon"><Mail size={18} /></span>
                    <div><small>Email</small><span>sanketfulzelek6@gmail.com</span></div>
                  </a>
                </li>
                <li>
                  <a href="tel:+918381001406">
                    <span className="about-icon"><Phone size={18} /></span>
                    <div><small>Phone</small><span>8381001406</span></div>
                  </a>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Skills</h2>
            <div className="title-underline"></div>
          </div>
          <div className="skills-list">
            {skillCategories.map((cat, index) => (
              <div key={cat.title} className="skills-row">
                <div className="skills-row-info">
                  <span className="skills-row-num">{`0${index + 1}`}</span>
                  <div>
                    <h3>{cat.title}</h3>
                    <p>{cat.blurb}</p>
                  </div>
                </div>
                <div className="skill-chips">
                  {cat.items.map((item) => (
                    <span key={item} className="skill-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="experience">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Experience</h2>
            <div className="title-underline"></div>
          </div>
          <div className="timeline">
            {experiences.map((exp, index) => (
              <div key={index} className="timeline-item" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-company">{exp.company}</h3>
                      {exp.period.includes('Present') && <span className="timeline-current"><i></i>Current</span>}
                      <div className="timeline-role">{exp.role}</div>
                    </div>
                    <div className="timeline-period">{exp.period}</div>
                  </div>
                  <div className="timeline-location">
                    <MapPin size={16} />
                    {exp.location}
                  </div>
                  <ul className="timeline-achievements">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
            <div className="title-underline"></div>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="project-header">
                  <h3 className="project-name">{project.name}</h3>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Let's Connect</h2>
            <div className="title-underline"></div>
          </div>
          <div className="contact-content">
            <p className="contact-text">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>

            <form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleFormChange}
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Message</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Tell me about your project..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" disabled={loading} className="btn btn-primary submit-btn">

                {loading ? <> <span className="spinner"></span> Loading </>
                  : <><Send size={20} /> Send Message </>}
              </button>

            </form>

            <div className="social-links">
              <a href="https://github.com/SanketFulzele" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github size={24} />
                <span>GitHub</span>
              </a>
              <a href="https://linkedin.com/in/sanketfulzele" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin size={24} />
                <span>LinkedIn</span>
              </a>
              <a href="mailto:sanketfulzelek6@gmail.com" className="social-link">
                <Mail size={24} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </section>



      {/* Personal Projects / Websites Section */}
      <PersonalProjects />

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Sanket Fulzele. Built with React & ❤️</p>
        </div>
      </footer>

<PersonalChatbot />

    </div>
  );
};

export default MyPortfolio;