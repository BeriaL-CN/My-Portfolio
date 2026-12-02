import React, { useEffect, useRef } from 'react';

const CaseStudyDetails = ({ caseStudy, triggerElement, onClose, onJumpToExperience }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!caseStudy) return undefined;

    const previousActiveElement = triggerElement || document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActiveElement && document.contains(previousActiveElement)) {
        previousActiveElement.focus();
      }
    };
  }, [caseStudy, onClose, triggerElement]);

  if (!caseStudy) return null;

  const media = Array.isArray(caseStudy.media) ? caseStudy.media.filter((item) => item?.src) : [];
  const links = Object.entries(caseStudy.links || {}).filter(([, url]) => url);
  const titleId = `case-study-title-${caseStudy.id}`;

  return (
    <div
      className="case-study-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        className="case-study-details"
        role="dialog"
        tabIndex="-1"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button type="button" className="case-study-close" onClick={onClose} aria-label="Close case study">
          &times;
        </button>
        <p className="case-study-eyebrow">{caseStudy.organization} · {caseStudy.category}</p>
        <h2 id={titleId}>{caseStudy.title}</h2>
        <div className="case-study-detail-grid">
          <div>
            <h3>Context</h3>
            <p>{caseStudy.context}</p>
            <h3>Problem</h3>
            <p>{caseStudy.problem}</p>
            <h3>My Role</h3>
            <p>{caseStudy.role}</p>
          </div>
          <div>
            <h3>What I Did</h3>
            <ul>{caseStudy.actions.map((action) => <li key={action}>{action}</li>)}</ul>
            <h3>Tools / Systems</h3>
            <p>{caseStudy.tools.join(' · ')}</p>
          </div>
        </div>
        <h3>Results</h3>
        <div className="case-study-metrics">
          {caseStudy.results.map((result) => (
            <div className="case-study-metric" key={result.label}>
              <strong>{result.label}</strong>
              {result.before ? <span>{result.before} → {result.after}</span> : <span>{result.value}</span>}
            </div>
          ))}
        </div>
        {media.length > 0 && (
          <>
            <h3>Media</h3>
            <div className="case-study-media">
              {media.map((item) => (
                <figure key={item.src} className="case-study-media-item">
                  {item.type === 'video' ? (
                    <video src={item.src} controls preload="metadata" aria-label={item.alt || item.caption || caseStudy.title} />
                  ) : (
                    <img src={item.src} alt={item.alt || item.caption || caseStudy.title} loading="lazy" />
                  )}
                  {item.caption && <figcaption>{item.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </>
        )}
        {links.length > 0 && (
          <>
            <h3>Links</h3>
            <ul className="case-study-links">
              {links.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {label.replace(/([A-Z])/g, ' $1').replace(/^./, (character) => character.toUpperCase())}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
        {caseStudy.evidence.length > 0 && (
          <>
            <h3>Evidence</h3>
            <ul className="case-study-evidence">
              {caseStudy.evidence.map((evidence) => (
                <li key={evidence.url}><a href={evidence.url} target="_blank" rel="noopener noreferrer">{evidence.label}</a> <span>({evidence.type})</span></li>
              ))}
            </ul>
          </>
        )}
        {caseStudy.relatedExperienceId && (
          <button type="button" className="case-study-related-link" onClick={() => onJumpToExperience(caseStudy.relatedExperienceId)}>
            View related experience
          </button>
        )}
        <div className="card-tags">
          {caseStudy.capabilities.map((capability) => <span className="tag" key={capability}>{capability}</span>)}
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetails;
