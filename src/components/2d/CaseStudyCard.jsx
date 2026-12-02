import React from 'react';

const CaseStudyCard = ({ caseStudy, onOpen }) => {
  const resultPreview = caseStudy.results.slice(0, 3);

  return (
    <article className="case-study-card">
      <div className="case-study-card-meta">
        <span>{caseStudy.organization}</span>
        <span>{caseStudy.category}</span>
      </div>
      <h3>{caseStudy.title}</h3>
      <p>{caseStudy.summary}</p>
      <div className="card-tags">
        {caseStudy.capabilities.map((capability) => <span className="tag" key={capability}>{capability}</span>)}
      </div>
      <div className="case-study-results" aria-label="Key results">
        {resultPreview.map((result) => (
          <div className="case-study-result" key={result.label}>
            <strong>{result.label}</strong>
            <span>{result.after ? `${result.before} → ${result.after}` : result.value}</span>
          </div>
        ))}
      </div>
      <button type="button" className="case-study-button" onClick={(event) => onOpen(caseStudy, event.currentTarget)}>
        View case study
      </button>
    </article>
  );
};

export default CaseStudyCard;

