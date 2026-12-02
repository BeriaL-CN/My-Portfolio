import React from 'react';

const HomeSection = ({ portfolioMeta }) => {
  const scrollToSection = (sectionId) => {
    const section = document.querySelector(`#${sectionId}`) || document.querySelector(`.${sectionId}-section`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="home-section" id="home">
      <div className="hero-content">
        <h1 className="hero-title">{portfolioMeta.name}</h1>
        <p className="hero-role">{portfolioMeta.primaryRole}</p>
        <p className="hero-subtitle">{portfolioMeta.headline}</p>
        <p className="hero-supporting">{portfolioMeta.secondaryPositioning} · {portfolioMeta.location}</p>

        <div className="hero-actions">
          <button type="button" className="hero-cta hero-cta-primary" onClick={() => scrollToSection('case-studies')}>
            View Case Studies
          </button>
          <button type="button" className="hero-cta hero-cta-secondary" onClick={() => scrollToSection('contact')}>
            Contact Me
          </button>
        </div>

        <button type="button" className="scroll-indicator" onClick={() => scrollToSection('case-studies')}>
          <span className="scroll-text">Scroll to case studies</span>
          <div className="scroll-arrow">
            <div className="arrow-line"></div>
            <div className="arrow-point"></div>
          </div>
        </button>
      </div>
    </section>
  );
};

export default HomeSection;
