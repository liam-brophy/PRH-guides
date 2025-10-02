import React from 'react';
import './SearchBox.css';

function SearchBox({ searchTerm, onSearchChange }) {
  return (
    <div className="search-box">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search guidelines... (e.g., 'resolution', 'bleed', 'naming')"
      />
    </div>
  );
}

export default SearchBox;
