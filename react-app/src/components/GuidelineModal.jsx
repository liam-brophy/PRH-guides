import React, { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import ContentRenderer from './ContentRenderer';
import './GuidelineModal.css';

function GuidelineModal({ section, onClose }) {
  useEffect(() => {
    if (section) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [section]);

  if (!section) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>
        
        <h2 className="modal-title">{section.title}</h2>
        
        <div className="modal-body">
          <ContentRenderer content={section.content} />
        </div>
      </div>
    </div>
  );
}

export default GuidelineModal;
