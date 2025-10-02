import './PDFLinks.css';

function PDFLinks() {
  const pdfLinks = [
    { name: 'Dutton', file: '/Dutton Style Guides_012825.pdf' },
    { name: 'Plume', file: '/Plume Style Guides_092721.pdf' },
    { name: 'Putnam', file: '/Putnam Style Guides_012825.pdf' },
    { name: 'Tarcher', file: '/Tarcher Style Guides_2025.pdf' },
    { name: 'Tiny Rep', file: '/Tiny Rep Style Guides_101922.pdf' }
  ];

  return (
    <div className="pdf-links">
      {pdfLinks.map((pdf) => (
        <a
          key={pdf.name}
          href={pdf.file}
          target="_blank"
          rel="noopener noreferrer"
          className="pdf-button"
        >
          {pdf.name}
        </a>
      ))}
    </div>
  );
}

export default PDFLinks;
