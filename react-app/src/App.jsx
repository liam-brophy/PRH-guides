import { useState, useMemo } from 'react';
import Header from './components/Header';
import SearchBox from './components/SearchBox';
import ExpandControls from './components/ExpandControls';
import GuidelineSection from './components/GuidelineSection';
import { guidelinesData } from './data/guidelinesData';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSections, setExpandedSections] = useState({});

  // Filter sections based on search term
  const filteredSections = useMemo(() => {
    if (!searchTerm) return guidelinesData;
    
    const lowerSearch = searchTerm.toLowerCase();
    return guidelinesData.filter(section => {
      const searchableText = [
        section.title,
        section.keywords,
        JSON.stringify(section.content)
      ].join(' ').toLowerCase();
      
      return searchableText.includes(lowerSearch);
    });
  }, [searchTerm]);

  // Auto-expand sections when searching
  const shouldExpand = (sectionId) => {
    if (searchTerm.length > 2) return true;
    return expandedSections[sectionId] || false;
  };

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const expandAll = () => {
    const allExpanded = {};
    guidelinesData.forEach(section => {
      allExpanded[section.id] = true;
    });
    setExpandedSections(allExpanded);
  };

  const collapseAll = () => {
    setExpandedSections({});
  };

  return (
    <div className="container">
      <Header />
      <SearchBox searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <ExpandControls onExpandAll={expandAll} onCollapseAll={collapseAll} />
      <div className="content">
        {filteredSections.map(section => (
          <GuidelineSection
            key={section.id}
            section={section}
            isExpanded={shouldExpand(section.id)}
            onToggle={() => toggleSection(section.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
