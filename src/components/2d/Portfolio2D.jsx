import React, { useCallback, useEffect, useState } from 'react';
// Project, about, and profile copy are normalized in one shared data adapter.
import ProjectCard from './ProjectCard';
import PortfolioHeader from './PortfolioHeader';
import HomeSection from './HomeSection';
import ContactSection from './ContactSection';
import ExperienceSection from './ExperienceSection';
import CaseStudyCard from './CaseStudyCard';
import CaseStudyDetails from './CaseStudyDetails';
import './Portfolio2D.css';

const sectionIds = ['home', 'about', 'experience', 'case-studies', 'projects', 'contact'];

const Portfolio2D = ({ earlierProjects, caseStudies, portfolioMeta, contactData, experienceData, capabilities, education }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [caseStudyTrigger, setCaseStudyTrigger] = useState(null);

  useEffect(() => {
    const sectionEntries = sectionIds
      .map((sectionId) => ({
        id: sectionId,
        element: document.querySelector(`.${sectionId}-section`) || document.querySelector(`#${sectionId}`),
      }))
      .filter((entry) => entry.element);

    const updateActiveSection = () => {
      const scrolledToBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (scrolledToBottom) {
        setActiveSection('contact');
        return;
      }

      const headerHeight = document.querySelector('.portfolio-header')?.offsetHeight || 0;
      // Use one stable scan line below the sticky header so short sections still own their range.
      const activationLine = window.scrollY + headerHeight + window.innerHeight * 0.28;
      const currentSection = sectionEntries.reduce((current, entry) => (
        entry.element.offsetTop <= activationLine ? entry.id : current
      ), 'home');

      setActiveSection(currentSection);
    };

    let animationFrame = null;
    const handleScroll = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        updateActiveSection();
        animationFrame = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();

    return () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const handleNavigate = (section) => {
    setActiveSection(section);
  };

  const handleOpenCaseStudy = useCallback((caseStudy, triggerElement) => {
    setCaseStudyTrigger(triggerElement);
    setSelectedCaseStudy(caseStudy);
  }, []);

  const handleCloseCaseStudy = useCallback(() => {
    setSelectedCaseStudy(null);
    setCaseStudyTrigger(null);
  }, []);

  const handleJumpToExperience = useCallback((experienceId) => {
    handleCloseCaseStudy();
    window.requestAnimationFrame(() => {
      document.getElementById(experienceId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [handleCloseCaseStudy]);

  return (
    <div className="portfolio-2d">
      <PortfolioHeader 
        portfolioMeta={portfolioMeta}
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
      />
      
      <main className="portfolio-main">
        <HomeSection portfolioMeta={portfolioMeta} />
        
        <section className="about-section" id="about">
          <div className="about-content">
            <h2>About Me</h2>
            <p>{portfolioMeta.summary}</p>
            <p className="about-opportunity">{portfolioMeta.location} · {portfolioMeta.opportunityStatus}</p>
            <div className="about-grid">
              <div>
                <h3>Capabilities</h3>
                {capabilities.map((group) => (
                  <div className="capability-group" key={group.name}>
                    <h4>{group.name}</h4>
                    <p>{group.items.join(' · ')}</p>
                  </div>
                ))}
              </div>
              <div>
                <h3>Education</h3>
                {education.map((item) => (
                  <div className="education-item" key={item.institution}>
                    <h4>{item.qualification}</h4>
                    <p>{item.institution} · {item.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ExperienceSection experienceData={experienceData} />

        <section className="case-studies-section" id="case-studies">
          <div className="section-header">
            <h2>Selected Case Studies</h2>
            <p>Real technical problems, actions taken and evidence of results</p>
          </div>
          <div className="case-studies-grid">
            {caseStudies.filter((caseStudy) => caseStudy.featured).sort((left, right) => left.priority - right.priority).map((caseStudy) => (
              <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} onOpen={handleOpenCaseStudy} />
            ))}
          </div>
        </section>
        
        <section className="projects-section" id="projects">
          <div className="section-header">
            <h2>Earlier Technical Projects</h2>
            <p>University and earlier technical work retained as supporting evidence</p>
          </div>
          <div className="projects-grid">
            {earlierProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
         </section>

         <ContactSection contactData={contactData} />
         </main>

         <CaseStudyDetails
           caseStudy={selectedCaseStudy}
           triggerElement={caseStudyTrigger}
           onClose={handleCloseCaseStudy}
           onJumpToExperience={handleJumpToExperience}
         />

     </div>
  );
};

export default Portfolio2D;
