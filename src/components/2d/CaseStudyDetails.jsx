import React, { useEffect } from 'react';

const CaseStudyDetails = ({ caseStudy, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!caseStudy) return null;

  return (
    <div className="case-study-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="case-study-details" role="dialog" aria-modal="true" aria-labelledby="case-study-title">
        <button type="button" className="case-study-close" onClick={onClose} aria-label="Close case study">&times;</button>
        <p className="case-study-eyebrow">{caseStudy.organization} · {caseStudy.category}</p>
        <h2 id="case-study-title">{caseStudy.title}</h2>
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
        <div className="card-tags">
          {caseStudy.capabilities.map((capability) => <span className="tag" key={capability}>{capability}</span>)}
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetails;

