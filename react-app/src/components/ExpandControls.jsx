import React from 'react';
import './ExpandControls.css';

function ExpandControls({ onExpandAll, onCollapseAll }) {
  return (
    <div className="expand-all">
      <button onClick={onExpandAll}>Expand All</button>
      <button onClick={onCollapseAll}>Collapse All</button>
    </div>
  );
}

export default ExpandControls;
