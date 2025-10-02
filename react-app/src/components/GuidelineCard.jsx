import React from 'react';
import * as FaIcons from 'react-icons/fa';
import './GuidelineCard.css';

function GuidelineCard({ section, onClick }) {
  const { title, icon, tags } = section;
  
  // Get the icon component dynamically
  const IconComponent = FaIcons[icon] || FaIcons.FaFile;

  return (
    <div className="guideline-card" onClick={onClick}>
      <div className="card-icon">
        <IconComponent />
      </div>
      <h3 className="card-title">{title}</h3>
      {tags && tags.length > 0 && (
        <div className="card-tags">
          {tags.map((tag, index) => (
            <span key={index} className={`card-tag ${tag.type}`}>
              {tag.text}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default GuidelineCard;
