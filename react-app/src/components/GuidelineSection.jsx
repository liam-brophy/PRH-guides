import React from 'react';
import './GuidelineSection.css';

function GuidelineSection({ section, isExpanded, onToggle }) {
  const { title, tags, content } = section;

  return (
    <div className={`section ${isExpanded ? 'active' : ''}`}>
      <div className="section-header" onClick={onToggle}>
        <span className="section-title">{title}</span>
        <span className="toggle-icon">▶</span>
      </div>
      <div className="section-content">
        <div className="section-inner">
          {tags && tags.length > 0 && (
            <div className="tags">
              {tags.map((tag, index) => (
                <span key={index} className={`tag ${tag.type}`}>
                  {tag.text}
                </span>
              ))}
            </div>
          )}

          {content.specs && content.specs.length > 0 && (
            <div className="specs">
              {content.specs.map((spec, index) => (
                <div key={index} className="spec-item">
                  <div className="spec-label">{spec.label}</div>
                  <div className="spec-value">{spec.value}</div>
                </div>
              ))}
            </div>
          )}

          {content.warning && (
            <div className="warning-box">
              {content.warning.title && <strong>{content.warning.title}</strong>}{' '}
              {content.warning.text}
            </div>
          )}

          {content.list && content.list.length > 0 && (
            <ul>
              {content.list.map((item, index) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default GuidelineSection;
