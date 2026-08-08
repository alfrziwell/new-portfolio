import React, { useState, useEffect } from 'react';
import ProfilePhoto from './assets/ProfilePhoto.png';
import CVAlifAlfarizi from './assets/CV_Alif_Alfarizi.pdf';
import {
  FiMapPin,
  FiCode,
  FiServer,
  FiLayout,
  FiZap,
  FiArrowRight,
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiGlobe,
  FiMenu,
  FiX,
  FiCheckCircle,
  FiPlus,
  FiMinus,
  FiPhone,
  FiDownload,
  FiClock,
  FiUser,
  FiAward
} from 'react-icons/fi';
import { FaInstagram } from 'react-icons/fa';

// Import Data from separate modular data file
import {
  technologies,
  services,
  clientProjects,
  personalProjects,
  faqsList
} from './data/portfolioData';

function App() {
  // Page Routing View State: 'home' | 'project-detail'
  const [currentView, setCurrentView] = useState('home');
  const [selectedProjectData, setSelectedProjectData] = useState(null);

  // Navigation Mobile Drawer
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Resume Modal State
  const [showResumeModal, setShowResumeModal] = useState(false);

  // Home Projects Selection Index
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);

  // Creative Designs Slider Index
  const [currentDesignIndex, setCurrentDesignIndex] = useState(0);

  // FAQ Accordion State
  const [openFaqIndices, setOpenFaqIndices] = useState([0]);

  const toggleFaq = (index) => {
    if (openFaqIndices.includes(index)) {
      setOpenFaqIndices(openFaqIndices.filter((i) => i !== index));
    } else {
      setOpenFaqIndices([...openFaqIndices, index]);
    }
  };

  // Scroll spy for home page
  useEffect(() => {
    if (currentView !== 'home') return;

    const handleScroll = () => {
      const sections = ['home', 'services', 'projects', 'designs', 'about', 'faqs', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveNav(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const renderServiceIcon = (iconType) => {
    switch (iconType) {
      case 'code':
        return <FiCode className="w-6 h-6 text-white" />;
      case 'server':
        return <FiServer className="w-6 h-6 text-white" />;
      case 'layout':
        return <FiLayout className="w-6 h-6 text-white" />;
      case 'zap':
        return <FiZap className="w-6 h-6 text-white" />;
      default:
        return <FiCode className="w-6 h-6 text-white" />;
    }
  };

  const handleNextDesign = () => {
    setCurrentDesignIndex((prev) => (prev + 1) % personalProjects.length);
  };

  const handlePrevDesign = () => {
    setCurrentDesignIndex((prev) => (prev - 1 + personalProjects.length) % personalProjects.length);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3500);
  };

  const openProjectPage = (project) => {
    setSelectedProjectData(project);
    setCurrentView('project-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToHome = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0b0b0e] text-neutral-200 min-h-screen font-poppins selection:bg-neutral-800 selection:text-white">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0b0b0e]/90 border-b border-neutral-900/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={backToHome}
            className="text-xl md:text-2xl font-bold tracking-tight text-white hover:text-neutral-300 transition-colors focus:outline-none cursor-pointer"
          >
            Alfarizi
          </button>

          {/* Nav items or Back button */}
          {currentView === 'home' ? (
            <>
              <nav className="hidden md:flex items-center space-x-8">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'services', label: 'Services' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'about', label: 'About' },
                  { id: 'faqs', label: 'FAQs' }
                ].map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`text-sm font-medium transition-colors ${activeNav === link.id ? 'text-white font-semibold' : 'text-neutral-400 hover:text-neutral-200'
                      }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="hidden md:block">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-5 py-2 text-xs md:text-sm font-medium text-neutral-300 bg-neutral-900/80 border border-neutral-800 rounded-md hover:border-neutral-600 hover:bg-neutral-800 hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  Contact
                </button>
              </div>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-neutral-400 hover:text-white focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </>
          ) : (
            <button
              onClick={backToHome}
              className="inline-flex items-center space-x-2 px-4 py-2 text-xs md:text-sm font-medium text-neutral-300 bg-neutral-900 border border-neutral-800 rounded-md hover:bg-neutral-800 hover:text-white transition-all shadow-sm cursor-pointer"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>
          )}
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && currentView === 'home' && (
          <div className="md:hidden bg-[#0e0e12] border-b border-neutral-800 px-6 py-6 space-y-4">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services' },
              { id: 'projects', label: 'Projects' },
              { id: 'about', label: 'About' },
              { id: 'faqs', label: 'FAQs' }
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base text-neutral-300 hover:text-white py-1"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToSection('contact');
              }}
              className="w-full text-center px-4 py-2.5 text-sm font-medium text-white bg-neutral-800 border border-neutral-700 rounded-md hover:bg-neutral-700 transition"
            >
              Contact
            </button>
          </div>
        )}
      </header>

      {/* VIEW 1: HOME PAGE VIEW */}
      {currentView === 'home' && (
        <main className="relative z-10">
          {/* HERO SECTION */}
          <section id="home" className="pt-16 pb-24 md:pt-24 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
            {/* Location Tag */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-neutral-800 bg-neutral-900/50 text-neutral-400 text-xs md:text-sm mb-8 tracking-wide">
              <FiMapPin className="text-neutral-400 w-3.5 h-3.5" />
              <span>Bandung, Indonesia</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl">
              I’m Alif Alfarizi <br />
              <span className="text-neutral-100">Web Developer</span>
            </h1>

            {/* Subtitle */}
            <p className="text-neutral-400 text-sm md:text-base lg:text-lg max-w-2xl leading-relaxed mb-10 font-light">
              I specialize in researching and analyzing your brand and provide you a beautiful and effective website for making a digital standing among your competitors
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-md bg-white text-neutral-950 text-xs md:text-sm font-semibold hover:bg-neutral-200 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                Get yours now
              </button>
              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-3.5 rounded-md bg-neutral-900/90 text-neutral-200 border border-neutral-800 text-xs md:text-sm font-medium hover:border-neutral-600 hover:text-white transition-all text-center cursor-pointer"
              >
                See my works
              </a>
            </div>

            {/* Technologies Bar */}
            <div className="w-full max-w-4xl pt-8 border-t border-neutral-900/80">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-widest mb-6">
                Technologies I Use
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 text-xs font-normal text-neutral-300 bg-neutral-900/60 border border-neutral-800/80 rounded-md hover:border-neutral-600 hover:text-white hover:bg-neutral-800/70 transition-all duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* MY SERVICES SECTION */}
          <section id="services" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/70">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                  My Services
                </h2>
                <p className="text-neutral-400 text-sm md:text-base leading-relaxed font-light">
                  Explore my range of services designed to go beyond aesthetics. I craft visually appealing and fully functional websites tailored to your business needs.
                </p>
                <div>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="px-6 py-3 text-xs md:text-sm font-medium text-neutral-200 bg-neutral-900 border border-neutral-800 rounded-md hover:border-neutral-600 hover:bg-neutral-800 hover:text-white transition-all shadow-sm cursor-pointer"
                  >
                    Learn More
                  </button>
                </div>
              </div>

              {/* Right Column: Stacked Service Items */}
              <div className="lg:col-span-7 divide-y divide-neutral-900 border-t border-b border-neutral-900">
                {services.map((service) => (
                  <div key={service.id} className="py-8 md:py-10 space-y-4 group">
                    <div className="flex items-center space-x-4">
                      <div className="p-2.5 rounded-lg bg-neutral-900/80 border border-neutral-800 group-hover:border-neutral-700 transition-colors">
                        {renderServiceIcon(service.iconType)}
                      </div>
                      <h3 className="text-xl md:text-2xl font-semibold text-white group-hover:text-neutral-100 transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-neutral-400 text-sm md:text-base leading-relaxed font-light pl-0 md:pl-14">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PROJECTS I'VE CREATED FOR MY CLIENTS SECTION */}
          <section id="projects" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/70">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-12 md:mb-16 leading-tight max-w-2xl">
              Projects I’ve Created for My Clients
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Project Titles & Description */}
              <div className="lg:col-span-6 space-y-6 divide-y divide-white">
                {clientProjects.map((project, idx) => {
                  const isSelected = selectedProjectIndex === idx;
                  return (
                    <div
                      key={project.id}
                      onClick={() => setSelectedProjectIndex(idx)}
                      className="pt-6 cursor-pointer group transition-all"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3
                          className={`text-xl md:text-2xl font-semibold transition-colors ${isSelected ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'
                            }`}
                        >
                          {project.name}
                        </h3>
                      </div>

                      {isSelected && (
                        <div className="mt-3 space-y-4">
                          <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light">
                            {project.description}
                          </p>
                          <div className="pt-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openProjectPage(project);
                              }}
                              className="inline-flex items-center text-xs font-medium text-neutral-300 hover:text-white space-x-1.5 group/link cursor-pointer"
                            >
                              <span>Learn more</span>
                              <FiArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Project Showcase Display Card */}
              <div className="lg:col-span-6">
                <div
                  onClick={() => openProjectPage(clientProjects[selectedProjectIndex])}
                  className="relative rounded-2xl border border-neutral-800/80 bg-neutral-900/40 overflow-hidden shadow-2xl p-4 md:p-6 group cursor-pointer"
                >
                  <div className="relative aspect-16/10 rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800">
                    <img
                      src={clientProjects[selectedProjectIndex].image}
                      alt={clientProjects[selectedProjectIndex].name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-neutral-950/80 via-transparent to-transparent opacity-60"></div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-semibold text-white">
                        {clientProjects[selectedProjectIndex].name}
                      </h4>
                      <p className="text-xs text-neutral-400 font-light">
                        {clientProjects[selectedProjectIndex].subtitle}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openProjectPage(clientProjects[selectedProjectIndex]);
                      }}
                      className="p-2.5 rounded-lg bg-neutral-800/90 text-neutral-300 hover:text-white hover:bg-neutral-700 transition cursor-pointer"
                      title="View Project Details Page"
                    >
                      <FiExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CREATIVE DESIGNS MADE FOR MY CLIENTS SECTION */}
          <section id="designs" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/70">
            {/* Header Row with Title and Navigation Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight max-w-2xl">
                Academic & Personal Projects
              </h2>

              {/* Slider Navigation Controls */}
              <div className="flex items-center space-x-4 self-start md:self-auto">
                <span className="text-xs md:text-sm font-medium text-neutral-400 tracking-wider">
                  {currentDesignIndex + 1}/{personalProjects.length}
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrevDesign}
                    className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 transition active:scale-95 cursor-pointer"
                    aria-label="Previous Slide"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextDesign}
                    className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 transition active:scale-95 cursor-pointer"
                    aria-label="Next Slide"
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Cards Grid / Carousel Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personalProjects.map((design, index) => {
                const isActive = index === currentDesignIndex;
                return (
                  <div
                    key={design.id}
                    onClick={() => openProjectPage(design)}
                    className={`rounded-2xl bg-neutral-900/30 border p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer ${isActive
                      ? 'border-neutral-700 bg-neutral-900/70 shadow-lg ring-1 ring-neutral-700/50 scale-[1.01]'
                      : 'border-neutral-900 hover:border-neutral-800 hover:bg-neutral-900/50'
                      }`}
                  >
                    <div className="space-y-4">
                      {/* Design Mockup Image */}
                      <div className="aspect-16/10 rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800 relative group">
                        <img
                          src={design.image}
                          alt={design.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Card Content */}
                      <div className="pt-2">
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {design.title}
                        </h3>
                        <p className="text-neutral-400 text-xs leading-relaxed font-light">
                          {design.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-neutral-900/80">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openProjectPage(design);
                        }}
                        className="inline-flex items-center text-xs font-medium text-neutral-400 hover:text-white space-x-1.5 group/link cursor-pointer"
                      >
                        <span>Learn more</span>
                        <FiArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ABOUT ME SECTION */}
          <section id="about" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-900/70">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Portrait Photo with Offset Graphic Box Frame */}
              <div className="lg:col-span-5 flex justify-center lg:justify-start">
                <div className="relative group">
                  {/* Behind frame box outline */}
                  <div className="absolute -inset-4 rounded-2xl border-2 border-neutral-700/80 translate-x-4 translate-y-4 pointer-events-none group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-300"></div>

                  {/* Main Photo Container */}
                  <div className="relative w-64 sm:w-80 md:w-88 aspect-3/4 rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl">
                    <img
                      src={ProfilePhoto}
                      alt="Alif Alfairzi - Web Developer"
                      className="w-full h-full object-cover object-center transition-all duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Bio Details */}
              <div className="lg:col-span-7 space-y-6">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-snug">
                  I am Alfarizi, a full stack web developer and a programmer working remotely in my home at Bandung, Indonesia
                </h2>

                <div className="space-y-4 text-neutral-400 text-xs md:text-sm leading-relaxed font-light">
                  <p>
                    I’m a fresh graduate in Computer and Network Engineering with a strong passion for web development and technology. Throughout my learning journey, I’ve worked with PHP, CodeIgniter, Arduino, and various web technologies to build functional and user-friendly applications.
                  </p>
                  <p>
                    My experience includes developing Content Management Systems (CMS), managing content-driven applications, and creating efficient digital solutions that solve real-world problems. Beyond technical skills, I’ve also developed leadership and teamwork through active involvement in organizations.
                  </p>
                  <p>
                    These days, I spend my time learning new technologies, improving my development skills, and building web applications that are clean, responsive, and meaningful. My goal is to continue growing as a full-stack web developer while creating modern, reliable, and impactful digital experiences.
                  </p>
                </div>

                {/* Action Buttons: My Resume & Hire me */}
                <div className="pt-4 flex items-center space-x-3">
                  <button
                    onClick={() => setShowResumeModal(true)}
                    className="px-5 py-2.5 rounded-md bg-white text-neutral-950 text-xs font-semibold hover:bg-neutral-200 transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    My Resume
                  </button>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="px-5 py-2.5 rounded-md bg-neutral-900 text-neutral-300 border border-neutral-800 text-xs font-medium hover:border-neutral-600 hover:text-white transition-all cursor-pointer"
                  >
                    Hire me
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* FREQUENTLY ASKED QUESTIONS SECTION */}
          <section id="faqs" className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto border-t border-neutral-900/70">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {faqsList.map((faq, index) => {
                const isOpen = openFaqIndices.includes(index);
                return (
                  <div
                    key={faq.id}
                    className="border-b border-neutral-900 pb-5"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between text-left py-2 focus:outline-none group cursor-pointer"
                    >
                      <span className="text-sm md:text-base font-semibold text-white group-hover:text-neutral-300 transition-colors pr-4">
                        {faq.q}
                      </span>
                      <span className="text-white text-lg font-bold shrink-0">
                        {isOpen ? <FiMinus className="w-5 h-5 text-neutral-300" /> : <FiPlus className="w-5 h-5 text-neutral-400" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-3 text-neutral-400 text-xs md:text-sm leading-relaxed font-light pr-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* GET IN TOUCH / CONTACT SECTION */}
          <section id="contact" className="py-20 md:py-28 px-6 md:px-12 bg-[#131316] border-t border-neutral-900/80">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Get in touch Header & Info */}
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs text-neutral-400 font-light block tracking-wide">
                  Contact me
                </span>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none">
                  Get in touch
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light max-w-sm pt-2">
                  It is very important for us to keep in touch with you, so we are always ready to answer any question that interests you.
                </p>

                {/* Minimal Social Icons Row */}
                <div className="flex items-center space-x-5 pt-4">
                  <a
                    href="https://www.instagram.com/alfrzialif/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-neutral-400 transition-colors"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://github.com/alfrziwell"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-neutral-400 transition-colors"
                    aria-label="GitHub"
                  >
                    <FiGithub className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/alif-alfarizi-8b7420293/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-neutral-400 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://alifalfariziportfolio.netlify.app"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-neutral-400 transition-colors"
                    aria-label="Website"
                  >
                    <FiGlobe className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7 pt-2">
                {contactSubmitted ? (
                  <div className="p-8 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center space-y-4">
                    <div className="inline-flex p-3 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                      <FiCheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Thank You!</h3>
                    <p className="text-sm text-neutral-400">
                      Your message has been received. Alfarizi will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-8">
                    {/* Row 1: Full name & Email address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
                      <div className="relative">
                        <input
                          type="text"
                          required
                          placeholder="Full name"
                          value={contactForm.fullName}
                          onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                          className="w-full bg-transparent border-b border-white pb-2 text-xs md:text-sm text-white placeholder-neutral-400 placeholder:font-light focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          placeholder="Email address"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full bg-transparent border-b border-white pb-2 text-xs md:text-sm text-white placeholder-neutral-400 placeholder:font-light focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                    </div>

                    {/* Row 2: Phone Number & Subject */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
                      <div className="relative">
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          className="w-full bg-transparent border-b border-white pb-2 text-xs md:text-sm text-white placeholder-neutral-400 placeholder:font-light focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Subject"
                          value={contactForm.subject}
                          onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                          className="w-full bg-transparent border-b border-white pb-2 text-xs md:text-sm text-white placeholder-neutral-400 placeholder:font-light focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                    </div>

                    {/* Row 3: Write your message here */}
                    <div className="relative pt-4">
                      <textarea
                        rows="3"
                        required
                        placeholder="Write your message here"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className="w-full bg-transparent border-b border-white pb-2 text-xs md:text-sm text-white placeholder-neutral-400 placeholder:font-light focus:outline-none focus:border-white transition-colors resize-none"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xs bg-white text-neutral-950 text-xs font-medium hover:bg-neutral-200 transition-all shadow-sm active:scale-95 cursor-pointer"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* VIEW 2: DEDICATED PROJECT DETAILS PAGE VIEW */}
      {currentView === 'project-detail' && selectedProjectData && (
        <main className="relative z-10 py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto animate-fadeIn">
          {/* Breadcrumb & Navigation Header */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-neutral-900">
            <button
              onClick={backToHome}
              className="inline-flex items-center space-x-2 text-xs md:text-sm font-medium text-neutral-400 hover:text-white transition cursor-pointer"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio Overview</span>
            </button>

            <span className="text-xs text-neutral-500 uppercase tracking-widest font-mono">
              Project Showcase
            </span>
          </div>

          {/* Project Header Title & Category */}
          <div className="space-y-4 max-w-3xl mb-12">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 text-xs font-medium">
              <span>{selectedProjectData.category || selectedProjectData.subtitle}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              {selectedProjectData.name || selectedProjectData.title}
            </h1>

            <p className="text-neutral-400 text-sm md:text-base lg:text-lg font-light leading-relaxed">
              {selectedProjectData.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={selectedProjectData.demoUrl || '#'}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => {
                  if (!selectedProjectData.demoUrl || selectedProjectData.demoUrl === '#') {
                    e.preventDefault();
                    alert(`Launching live preview for ${selectedProjectData.name || selectedProjectData.title}!`);
                  }
                }}
                className="px-6 py-3 rounded-md bg-white text-neutral-950 text-xs md:text-sm font-semibold hover:bg-neutral-200 transition-all shadow-md flex items-center space-x-2"
              >
                <span>Live Preview</span>
                <FiExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 rounded-md bg-neutral-900 text-neutral-300 border border-neutral-800 text-xs md:text-sm font-medium hover:border-neutral-600 hover:text-white transition"
              >
                Get Similar Web App
              </button>
            </div>
          </div>

          {/* Large Hero Image Showcase */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800 shadow-2xl mb-16 group">
            <img
              src={selectedProjectData.image}
              alt={selectedProjectData.name || selectedProjectData.title}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-linear-to-t from-neutral-950/40 via-transparent to-transparent"></div>
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Story, Features & Impact */}
            <div className="lg:col-span-8 space-y-12">
              {/* Project Story & Background */}
              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  Project Background & Overview
                </h3>
                <p className="text-neutral-400 text-sm md:text-base leading-relaxed font-light">
                  {selectedProjectData.overview || selectedProjectData.description}
                </p>
              </div>

              {/* Key Features Breakdown */}
              {selectedProjectData.features && (
                <div className="space-y-6">
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                    Key Features & Technical Capabilities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedProjectData.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80 flex items-start space-x-3"
                      >
                        <FiCheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                        <span className="text-xs md:text-sm text-neutral-300 font-light leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Results & Key Milestones */}
              {selectedProjectData.results && (
                <div className="space-y-4 p-6 rounded-2xl bg-neutral-900/30 border border-neutral-800">
                  <div className="flex items-center space-x-2 text-white font-semibold">
                    <FiAward className="w-5 h-5 text-amber-400" />
                    <h3 className="text-lg md:text-xl font-bold tracking-tight">
                      Key Results & Impact
                    </h3>
                  </div>
                  <ul className="space-y-2 pl-2">
                    {selectedProjectData.results.map((result, idx) => (
                      <li key={idx} className="text-xs md:text-sm text-neutral-300 font-light list-disc list-inside">
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Sidebar Column: Metadata */}
            <div className="lg:col-span-4 space-y-8 p-6 md:p-8 rounded-2xl bg-neutral-900/40 border border-neutral-800/80">
              {/* Client Info */}
              <div className="space-y-1">
                <span className="text-xs text-neutral-500 font-medium uppercase tracking-wider flex items-center space-x-1.5">
                  <FiUser className="w-3.5 h-3.5" />
                  <span>Client</span>
                </span>
                <p className="text-sm font-semibold text-white">
                  {selectedProjectData.client || 'Client Confidential'}
                </p>
              </div>

              {/* Timeline */}
              <div className="space-y-1">
                <span className="text-xs text-neutral-500 font-medium uppercase tracking-wider flex items-center space-x-1.5">
                  <FiClock className="w-3.5 h-3.5" />
                  <span>Timeline</span>
                </span>
                <p className="text-sm font-semibold text-white">
                  {selectedProjectData.duration || '2-3 Weeks'}
                </p>
              </div>

              {/* My Role */}
              <div className="space-y-1">
                <span className="text-xs text-neutral-500 font-medium uppercase tracking-wider flex items-center space-x-1.5">
                  <FiCode className="w-3.5 h-3.5" />
                  <span>Role</span>
                </span>
                <p className="text-sm font-semibold text-white">
                  {selectedProjectData.role || 'Full Stack Web Developer'}
                </p>
              </div>

              {/* Tech Stack Tags */}
              {selectedProjectData.tags && (
                <div className="space-y-3 pt-4 border-t border-neutral-800">
                  <span className="text-xs text-neutral-500 font-medium uppercase tracking-wider block">
                    Technologies Used
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProjectData.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs font-normal text-neutral-300 bg-neutral-900 border border-neutral-800 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Sidebar CTA Button */}
              <div className="pt-4 border-t border-neutral-800">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-3 rounded-md bg-white text-neutral-950 text-xs font-semibold hover:bg-neutral-200 transition shadow-sm text-center cursor-pointer"
                >
                  Start Project Like This
                </button>
              </div>
            </div>
          </div>

          {/* Footer Back Button */}
          <div className="mt-20 pt-8 border-t border-neutral-900 flex justify-between items-center">
            <button
              onClick={backToHome}
              className="inline-flex items-center space-x-2 text-xs md:text-sm font-medium text-neutral-300 hover:text-white transition cursor-pointer"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio Overview</span>
            </button>
          </div>
        </main>
      )}

      {/* FOOTER SECTION */}
      <footer className="bg-[#09090c] text-neutral-400 border-t border-neutral-900 pt-16 pb-8 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Columns */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-900">
            {/* Column 1: Brand & Summary */}
            <div className="md:col-span-5 space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                Alif Alfarizi
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-neutral-400 font-light max-w-sm">
                Aspiring full-stack web developer passionate about creating scalable, responsive, and user-friendly web applications with a focus on performance and usability.
              </p>
              <div>
                <button
                  onClick={() => setShowResumeModal(true)}
                  className="px-4 py-2 rounded-md bg-white text-neutral-950 text-xs font-semibold hover:bg-neutral-200 transition shadow-sm cursor-pointer"
                >
                  My Resume
                </button>
              </div>

              <div className="flex items-center space-x-3 pt-4">
                <a href="https://www.instagram.com/alfrzialif/" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition" aria-label="Facebook">
                  <FaInstagram className="w-3.5 h-3.5" />
                </a>
                <a href="https://github.com/alfrziwell" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition" aria-label="GitHub">
                  <FiGithub className="w-3.5 h-3.5" />
                </a>
                <a href="https://www.linkedin.com/in/alif-alfarizi-8b7420293/" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition" aria-label="LinkedIn">
                  <FiLinkedin className="w-3.5 h-3.5" />
                </a>
                <a href="https://alifalfariziportfolio.netlify.app" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition" aria-label="Website">
                  <FiGlobe className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Divider line for desktop */}
            <div className="hidden md:block md:col-span-1 border-r border-neutral-900"></div>

            {/* Column 2: Contact Me Info */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-sm font-semibold text-white">Contact me</h4>
              <div className="space-y-3 text-xs md:text-sm font-light">
                <div>
                  <span className="block font-semibold text-neutral-300">Email:</span>
                  <a href="mailto:alifalfariziiwu@gmail.com" className="text-neutral-400 hover:text-white transition">
                    alifalfariziiwu@gmail.com
                  </a>
                </div>
                <div>
                  <span className="block font-semibold text-neutral-300">Address:</span>
                  <p className="text-neutral-400">
                    Bandung<br />
                    Jawa Barat, Indonesia
                  </p>
                </div>
              </div>
            </div>

            {/* Column 3: Menu Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-sm font-semibold text-white">Menu</h4>
              <ul className="space-y-2 text-xs md:text-sm font-light">
                <li><a href="#home" onClick={() => setCurrentView('home')} className="hover:text-white transition">Home</a></li>
                <li><a href="#services" onClick={() => setCurrentView('home')} className="hover:text-white transition">Services</a></li>
                <li><a href="#projects" onClick={() => setCurrentView('home')} className="hover:text-white transition">Projects</a></li>
                <li><a href="#designs" onClick={() => setCurrentView('home')} className="hover:text-white transition">Designs</a></li>
                <li><a href="#about" onClick={() => setCurrentView('home')} className="hover:text-white transition">About me</a></li>
                <li><a href="#faqs" onClick={() => setCurrentView('home')} className="hover:text-white transition">FAQs</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-8 text-center text-[11px] md:text-xs text-neutral-500 font-light">
            Copyright © 2025 Alif Alfarizi - All rights reserved || Designed By: Alfarizi
          </div>
        </div>
      </footer>

      {/* RESUME MODAL */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#121216] border border-neutral-800 p-6 md:p-8 shadow-2xl space-y-6">
            <button
              onClick={() => setShowResumeModal(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800 transition"
            >
              <FiX className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Alif Alfarizi - Resume</h3>
              <p className="text-xs text-neutral-400">Full Stack Web Developer & Programmer</p>
            </div>

            <div className="space-y-3 text-xs text-neutral-300 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800 leading-relaxed font-light">
              <p><strong className="text-white">Experience:</strong> 3+ Years in Front-End & Back-End</p>
              <p><strong className="text-white">Key Skills:</strong> HTML, CSS, JavaScript, PHP, React.js, CodeIgniter, Laravel, Tailwind CSS, REST API, Dart, Flutter, Blockchain, Solidity, Ethereum, Hyperledger Fabric, Hyperledger Caliper, Hardhat, Remix IDE, MetaMask, MySQL, PostgreSQL, Java, C++, C, Git, GitHub, Linux</p>
              <p><strong className="text-white">Current Role:</strong> Full Stack Web Developer</p>
              <p><strong className="text-white">Location:</strong> Bandung, West Java, Indonesia</p>
            </div>

            <div className="flex gap-3">
              <a
                href={CVAlifAlfarizi}
                download="CV_Alif_Alfarizi.pdf"
                className="flex-1 py-3 rounded-lg bg-white text-neutral-950 text-xs font-semibold hover:bg-neutral-200 transition text-center flex items-center justify-center space-x-2"
              >
                <FiDownload className="w-4 h-4" />
                <span>Download CV</span>
              </a>

              <button
                onClick={() => setShowResumeModal(false)}
                className="px-5 py-3 rounded-lg bg-neutral-900 text-neutral-300 border border-neutral-800 text-xs font-medium hover:bg-neutral-800 hover:text-white transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
