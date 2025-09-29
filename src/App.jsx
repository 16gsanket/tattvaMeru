import React, { useState, useEffect } from "react";
import "./App.css";

// -------------------- DATA --------------------
const companyData = {
  name: "TattvaMeru",
  domain: "tattvameru.com",
  description:
    "At Tattvameru, we believe that every great idea has the power to transform lives. As a forward-looking research company, we welcome innovation from all sectors—science, technology, industry, and beyond. Our objective is to discover, develop, and support groundbreaking concepts that improve the way people live and work. By fostering creativity and collaboration, we aim to turn bold ideas into practical solutions that contribute to a smarter, healthier, and more sustainable future.",
  mission:
    "To discover, develop, and support groundbreaking concepts that improve the way people live and work",
  values: ["Creativity", "Collaboration", "Sustainability", "Innovation"],
  focus_areas: [
    {
      title: "Science & Research",
      description:
        "Advancing scientific discovery through innovative research methodologies and breakthrough technologies.",
      icon: "🔬",
    },
    {
      title: "Technology Innovation",
      description:
        "Developing cutting-edge technological solutions that address real-world challenges.",
      icon: "💡",
    },
    {
      title: "Industry Solutions",
      description:
        "Creating practical applications that transform industries and improve operational efficiency.",
      icon: "🏭",
    },
    {
      title: "Sustainable Future",
      description:
        "Building environmentally conscious solutions for a more sustainable tomorrow.",
      icon: "🌱",
    },
  ],
  process: [
    {
      step: "Discover",
      description:
        "Identifying breakthrough concepts and innovative ideas across all sectors",
    },
    {
      step: "Develop",
      description: "Transforming concepts into practical, implementable solutions",
    },
    {
      step: "Support",
      description:
        "Providing ongoing support to ensure successful implementation and impact",
    },
  ],
};

// -------------------- COMPONENTS --------------------

// Navigation
const Navigation = ({ activeSection, scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "process", label: "Process" },
    { id: "values", label: "Values" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          {companyData.name}
        </a>
        <ul className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <li key={item.id} className="nav-item">
              <a
                href={`#${item.id}`}
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                  setIsMobileMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          ☰
        </button>
      </div>
    </nav>
  );
};

// Hero
const HeroSection = ({ scrollToSection }) => (
  <section id="home" className="hero">
    <div className="hero-shapes">
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>
    </div>
    <div className="hero-content">
      <h1 className="hero-title">{companyData.name}</h1>
      <p className="hero-subtitle">
        Transforming innovative ideas into practical solutions for a smarter,
        healthier, and more sustainable future.
      </p>
      <div className="hero-cta">
        <a
          href="#about"
          className="cta-button"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("about");
          }}
        >
          Discover Our Mission
        </a>
      </div>
    </div>
  </section>
);

// About
const AboutSection = () => (
  <section id="about" className="section">
    <div className="section-container">
      <h2 className="section-title">About TattvaMeru</h2>
      <div className="about-content">
        <div>
          <p className="about-text">{companyData.description}</p>
        </div>
        <div className="about-features">
          {companyData.values.map((value, i) => (
            <div key={i} className="feature-item">
              <div className="feature-icon">✨</div>
              <h3 className="feature-title">{value}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Services
const ServicesSection = () => (
  <section id="services" className="section">
    <div className="section-container">
      <h2 className="section-title">Our Focus Areas</h2>
      <p className="section-subtitle">
        We embrace innovation from all sectors to create transformative solutions
      </p>
      <div className="services-grid">
        {companyData.focus_areas.map((area, i) => (
          <div key={i} className="service-card">
            <div className="service-icon">{area.icon}</div>
            <h3 className="service-title">{area.title}</h3>
            <p className="service-description">{area.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Process
const ProcessSection = () => (
  <section id="process" className="section">
    <div className="section-container">
      <h2 className="section-title">Our Innovation Process</h2>
      <p className="section-subtitle">
        How we transform breakthrough concepts into practical solutions
      </p>
      <div className="process-steps">
        {companyData.process.map((step, i) => (
          <div key={i} className="process-step">
            <div className="step-number">{i + 1}</div>
            <h3 className="step-title">{step.step}</h3>
            <p className="step-description">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Values
const ValuesSection = () => (
  <section id="values" className="section">
    <div className="section-container">
      <h2 className="section-title">Our Core Values</h2>
      <p className="section-subtitle">
        The principles that guide our mission and drive our innovation
      </p>
      <div className="values-grid">
        {companyData.values.map((value, i) => (
          <div key={i} className="value-card">
            <h3 className="value-title">{value}</h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Contact
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage("Thank you! We'll get back to you soon.");
      setFormData({ name: "", email: "", company: "", message: "" });
      setTimeout(() => setSubmitMessage(""), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="section">
      <div className="section-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Ready to transform your innovative ideas? Let's start the conversation.
        </p>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Connect With Us</h3>
            <p>
              At TattvaMeru, we're always excited to explore new opportunities
              and collaborate with forward-thinking individuals and
              organizations.
            </p>
            <div style={{ marginTop: "2rem" }}>
              <p>
                <strong>Email:</strong> info@{companyData.domain}
              </p>
              <p>
                <strong>Website:</strong> www.{companyData.domain}
              </p>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="company" className="form-label">
                Company/Organization
              </label>
              <input
                type="text"
                id="company"
                name="company"
                className="form-control"
                value={formData.company}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                className="form-control"
                value={formData.message}
                onChange={handleInputChange}
                required
              />
            </div>
            {submitMessage && (
              <div
                style={{
                  marginBottom: "1rem",
                  color: "var(--color-success)",
                  textAlign: "center",
                }}
              >
                {submitMessage}
              </div>
            )}
            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <p>&copy; 2025 {companyData.name}. All rights reserved.</p>
      <p>Transforming ideas into reality through innovation and collaboration.</p>
    </div>
  </footer>
);

// Scroll Progress
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress((window.scrollY / totalHeight) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div
      className="scroll-progress"
      style={{ transform: `scaleX(${progress / 100})` }}
    />
  );
};

// -------------------- APP --------------------
const App = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            setActiveSection(entry.target.id);
          }
        }),
      { threshold: 0.3 }
    );
    document
      .querySelectorAll(".section-container")
      .forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="app">
      <ScrollProgress />
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
      <HeroSection scrollToSection={scrollToSection} />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <ValuesSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default App;
