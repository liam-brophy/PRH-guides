import './ContentRenderer.css';

function ContentRenderer({ content }) {
  const renderItem = (item, index) => {
    // Handle table data
    if (item.type === 'table') {
      return (
        <div key={index} className="content-table-wrapper">
          {item.title && <h4 className="table-title">{item.title}</h4>}
          <table className="content-table">
            <tbody>
              {item.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  <td className="table-label">{row.label}</td>
                  <td className="table-value">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    // Handle lists
    if (item.type === 'list') {
      return (
        <div key={index} className="content-list">
          {item.title && <h4>{item.title}</h4>}
          <ul>
            {item.items.map((listItem, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: listItem }} />
            ))}
          </ul>
        </div>
      );
    }

    // Handle sections with subsections
    if (item.type === 'section') {
      return (
        <div key={index} className="content-section">
          {item.title && <h4>{item.title}</h4>}
          {item.content && <p>{item.content}</p>}
          {item.subsections && item.subsections.map((sub, i) => renderItem(sub, `${index}-${i}`))}
        </div>
      );
    }

    // Handle warning boxes
    if (item.type === 'warning') {
      return (
        <div key={index} className="warning-box">
          {item.title && <strong>{item.title}</strong>}
          <p>{item.text}</p>
        </div>
      );
    }

    // Handle tags
    if (item.type === 'tags') {
      return (
        <div key={index} className="tags-container">
          {item.tags.map((tag, i) => (
            <span key={i} className={`tag ${tag.type || ''}`}>
              {tag.text}
            </span>
          ))}
        </div>
      );
    }

    // Handle plain text
    if (item.type === 'text') {
      return <p key={index}>{item.text}</p>;
    }

    return null;
  };

  return (
    <div className="content-renderer">
      {content.map((item, index) => renderItem(item, index))}
    </div>
  );
}

export default ContentRenderer;
