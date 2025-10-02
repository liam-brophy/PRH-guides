import { useState, useMemo } from 'react';
import Header from './components/Header';
import SearchBox from './components/SearchBox';
import PDFLinks from './components/PDFLinks';
import GuidelineCard from './components/GuidelineCard';
import GuidelineModal from './components/GuidelineModal';
import { guidelinesData } from './data/guidelinesData';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState(null);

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

  const handleCardClick = (section) => {
    setSelectedSection(section);
  };

  const handleCloseModal = () => {
    setSelectedSection(null);
  };

  return (
    <div className="container">
      <Header />
      <SearchBox searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <PDFLinks />
      <div className="content">
        <div className="cards-grid">
          {filteredSections.map(section => (
            <GuidelineCard
              key={section.id}
              section={section}
              onClick={() => handleCardClick(section)}
            />
          ))}
        </div>
      </div>
      <GuidelineModal 
        section={selectedSection} 
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
