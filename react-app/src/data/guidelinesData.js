export const guidelinesData = [
  {
    id: 'file-naming',
    title: 'File Naming Convention',
    icon: 'FaFileSignature',
    keywords: 'file naming convention isbn pass pdf indesign',
    content: [
      {
        type: 'tags',
        tags: [{ text: 'FORMAT', type: 'default' }]
      },
      {
        type: 'table',
        title: 'Naming Structure',
        rows: [
          { label: 'Pattern', value: 'Title_ISBN_Content_Pass_Revision.ext' },
          { label: 'Example', value: 'AnnaKare_9780123456789_all_1p_r1.indd' }
        ]
      },
      {
        type: 'section',
        title: 'Components',
        subsections: [
          {
            type: 'list',
            items: [
              '<strong>Title:</strong> Max 8 chars, drop articles (The, A), no spaces',
              '<strong>Content:</strong> all (complete), fm (front matter), tx (text), bm (back matter)',
              '<strong>Pass:</strong> 1p, 2p, 3p, etc.',
              '<strong>Revision:</strong> r1, r2, etc.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'dimensions',
    title: 'Dimensions & Margins',
    icon: 'FaRuler',
    keywords: 'dimensions trim size bleed safety margins gutter',
    content: [
      {
        type: 'tags',
        tags: [{ text: 'CONFIRM WITH PRH', type: 'critical' }]
      },
      {
        type: 'table',
        title: 'Standard Measurements',
        rows: [
          { label: 'Bleed (all sides)', value: '0.125" (1/8" or 9pts)' },
          { label: 'Safety margin', value: '0.25" from trim edge' },
          { label: 'Gutter safety', value: '0.25" on both sides (varies by printer)' },
          { label: 'Important details from gutter', value: 'Minimum 0.5"' }
        ]
      }
    ]
  },
  {
    id: 'color',
    title: 'Color Specifications',
    icon: 'FaPalette',
    keywords: 'color cmyk rgb spot pantone black rich grayscale',
    content: [
      {
        type: 'tags',
        tags: [
          { text: '1-COLOR', type: 'default' },
          { text: '2-COLOR', type: 'default' },
          { text: '4-COLOR', type: 'default' }
        ]
      },
      {
        type: 'table',
        title: 'Color Profiles',
        rows: [
          { label: 'CMYK Colorspace', value: 'GRACoL 2013' },
          { label: 'RGB Colorspace', value: 'Adobe RGB (1998)' },
          { label: 'Max Ink (Uncoated)', value: '280%' },
          { label: 'Max Ink (Coated)', value: '320%' }
        ]
      },
      {
        type: 'section',
        title: 'Black Specifications',
        subsections: [
          {
            type: 'table',
            rows: [
              { label: 'Rich Black', value: 'C:70% M:60% Y:30% K:100%' },
              { label: 'Body type black', value: '100K ONLY (never rich black)' },
              { label: 'Minimum tint', value: '4% per separation' }
            ]
          }
        ]
      },
      {
        type: 'section',
        title: 'Spot Colors',
        subsections: [
          {
            type: 'table',
            rows: [
              { label: 'Library', value: 'Use Pantone+ Color V4 libraries' }
            ]
          }
        ]
      },
      {
        type: 'warning',
        title: 'CRITICAL',
        text: 'All spot colors MUST use exact names across Photoshop, Illustrator, InDesign. "Pantone 300 CV" ≠ "Pantone 300 CVC"'
      }
    ]
  },
  {
    id: 'image-resolution',
    title: 'Image Resolution',
    icon: 'FaImage',
    keywords: 'resolution dpi ppi image quality halftone line art',
    content: [
      {
        type: 'table',
        title: 'Halftone Images',
        rows: [
          { label: 'Minimum resolution', value: '300 dpi at reproduction size' },
          { label: 'Preferred resolution', value: '400 dpi+ for flexibility' }
        ]
      },
      {
        type: 'table',
        title: 'Line Art',
        rows: [
          { label: 'Vector (preferred)', value: 'No resolution limit (keep as vector!)' },
          { label: 'Bitmap', value: '1200 dpi at reproduction size' },
          { label: 'Bitmap acceptable range', value: '600-1200 dpi (higher = better)' }
        ]
      }
    ]
  },
  {
    id: 'fonts',
    title: 'Font Requirements',
    icon: 'FaFont',
    keywords: 'fonts opentype truetype postscript hand lettering type',
    content: [
      {
        type: 'tags',
        tags: [{ text: 'CRITICAL', type: 'critical' }]
      },
      {
        type: 'warning',
        title: 'FORBIDDEN',
        text: 'PostScript Type 1, OpenType SVG, Color Fonts, Variable Fonts, Apple Color Emoji, Adobe Fonts from CC'
      },
      {
        type: 'table',
        title: 'Font Requirements',
        rows: [
          { label: 'Accepted formats', value: 'OpenType and TrueType only' },
          { label: 'Approval', value: 'Must submit font list to PRH before starting' },
          { label: 'Minimum reversed type', value: '8pt' },
          { label: 'Black type', value: '100K only' }
        ]
      },
      {
        type: 'section',
        title: '4-Color Type & Hand Lettering',
        subsections: [
          {
            type: 'list',
            items: [
              '<strong>4-color type tints:</strong> Max 3 colors, 8pt minimum (4 colors for large display only)',
              '<strong>Hand lettering black:</strong> 100K breakout',
              '<strong>Hand lettering size:</strong> Not smaller than 8pt equivalent',
              '<strong>Reversed hand lettering:</strong> 1pt minimum stroke width'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'file-types',
    title: 'Accepted File Types',
    icon: 'FaFileAlt',
    keywords: 'file types psd tif jpg ai eps pdf accepted formats',
    content: [
      {
        type: 'table',
        title: 'Halftone Images',
        rows: [
          { label: 'Preferred', value: 'PSD, TIF' },
          { label: 'Acceptable', value: 'Hi-res JPG' }
        ]
      },
      {
        type: 'table',
        title: 'Vector Graphics',
        rows: [
          { label: 'Preferred', value: 'Native AI' },
          { label: 'Acceptable', value: 'EPS, editable PDF' },
          { label: '2-color spot', value: 'DCS EPS (submit test files)' }
        ]
      },
      {
        type: 'warning',
        title: 'FORBIDDEN',
        text: 'Word, PowerPoint, Keynote, RAW, 16-bit images'
      },
      {
        type: 'section',
        title: 'Best Practices',
        subsections: [
          {
            type: 'list',
            items: [
              'PNG/PDF may be acceptable (PRH will review)',
              'Keep layered when possible',
              'Do NOT embed images in InDesign—always link',
              'Each image = separate file (no multiple images per file)'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'indesign-prefs',
    title: 'InDesign Preferences',
    icon: 'FaCog',
    keywords: 'indesign settings typography hyphenation justification ligatures',
    content: [
      {
        type: 'tags',
        tags: [{ text: 'REQUIRED', type: 'default' }]
      },
      {
        type: 'table',
        title: 'Typography Settings',
        rows: [
          { label: 'Typographer\'s Quotes', value: '✓ ON' },
          { label: 'Apply Leading to Entire Paragraphs', value: '✓ ON' },
          { label: 'Composer', value: 'Adobe Single-line Composer' },
          { label: 'Ligatures', value: 'ON for serif body text' },
          { label: 'Substituted fonts', value: 'Highlight in pink' }
        ]
      },
      {
        type: 'table',
        title: 'Hyphenation',
        rows: [
          { label: 'Settings', value: '5/2/3/2 or 6/3/3/2' },
          { label: 'Max hyphens in stack', value: '2' }
        ]
      }
    ]
  },
  {
    id: 'typography',
    title: 'Typography Standards',
    icon: 'FaTextHeight',
    keywords: 'typography standards ellipses dashes fractions quotes widows orphans',
    content: [
      {
        type: 'table',
        title: 'Dashes & Punctuation',
        rows: [
          { label: 'Em dashes', value: 'No space before/after (Shift-Option-hyphen)' },
          { label: 'En dashes', value: 'For ranges (option-hyphen): 1952–1969' },
          { label: 'Ellipses', value: 'Don\'t break, don\'t start line with them' },
          { label: 'Fractions', value: 'Use case fractions (¾)' }
        ]
      },
      {
        type: 'table',
        title: 'Quotes & Special Characters',
        rows: [
          { label: 'Quotes', value: 'Curly quotes throughout, nested quotes may need kerning' },
          { label: 'Inches/Feet', value: 'Straight quotes (Control-Shift-quote, Control-quote)' }
        ]
      },
      {
        type: 'table',
        title: 'Widows & Orphans',
        rows: [
          { label: 'Widows', value: 'NOT allowed (last line alone at top of page)' },
          { label: 'Orphans', value: 'Allowed if 4+ characters including punctuation' },
          { label: 'Forced returns', value: 'Use soft return (Shift-Return) after word space' }
        ]
      }
    ]
  },
  {
    id: 'page-makeup',
    title: 'Page Makeup Standards',
    icon: 'FaColumns',
    keywords: 'page makeup space breaks subheads extracts page depth',
    content: [
      {
        type: 'table',
        title: 'Space Breaks & Subheads',
        rows: [
          { label: 'Space breaks', value: 'Min 2 lines above/below. At page edge, hold with 3 bullets/rule' },
          { label: 'Subheads', value: 'Can start page, need 2 lines below if at bottom' },
          { label: 'Extracts', value: 'No space above at top, no space below at bottom' }
        ]
      },
      {
        type: 'table',
        title: 'Page Consistency',
        rows: [
          { label: 'Page depth', value: 'Stay consistent. Max 3 non-standard spreads in a row' },
          { label: 'Running 1 line', value: 'Allowed long or short if necessary, but be consistent' }
        ]
      },
      {
        type: 'warning',
        title: 'Important',
        text: 'Do NOT use Vertical Justification in Text Frame Options'
      }
    ]
  },
  {
    id: 'workflow',
    title: 'Production Workflow',
    icon: 'FaSync',
    keywords: 'passes workflow 1p 2p production stages',
    content: [
      {
        type: 'table',
        title: 'Production Stages',
        rows: [
          { label: 'Sample Layouts', value: 'All design elements, export PDF in spreads with slug showing style names' },
          { label: '1P (First Pass)', value: 'Complete book with copyedited manuscript, all art in place, pagination confirmed' },
          { label: '2P/3P/etc', value: 'Corrected pages, image adjustments swapped in' },
          { label: 'Print-ready', value: 'Final InDesign package with fonts/images, printer\'s PDF settings applied' }
        ]
      },
      {
        type: 'warning',
        text: 'Always include PDFs with packaged InDesign submissions'
      }
    ]
  },
  {
    id: 'idtt',
    title: 'IDTT Files & PRH Styles',
    icon: 'FaFileCode',
    keywords: 'idtt styles penguin markup language pml',
    content: [
      {
        type: 'section',
        title: 'What is IDTT?',
        subsections: [
          {
            type: 'list',
            items: [
              'IDTT = PRH\'s proprietary text format from Word conversion',
              'Eliminates Word formatting, optimizes for typesetting',
              '<strong>Do NOT rename</strong> style names from IDTT file',
              'Can edit style specs, create new styles, delete unused'
            ]
          }
        ]
      },
      {
        type: 'section',
        title: 'Special Character Styles',
        subsections: [
          {
            type: 'list',
            items: [
              '&lt;dcrit&gt; - Diacritical marks',
              '&lt;emoji&gt; - Emoji characters',
              '&lt;cyr&gt; - Cyrillic characters',
              '&lt;frac&gt; - Fractions',
              '&lt;grk&gt; - Greek characters',
              '&lt;heb&gt; - Hebrew characters',
              '&lt;lang&gt; - Language-specific',
              '&lt;sym&gt; - Symbols'
            ]
          }
        ]
      },
      {
        type: 'section',
        title: 'Features',
        subsections: [
          {
            type: 'list',
            items: [
              'Tables import as InDesign tables',
              'Footnotes remain linked'
            ]
          }
        ]
      }
    ]
  }
];
