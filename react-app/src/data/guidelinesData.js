export const guidelinesData = [
  {
    id: 'software-versions',
    title: '📦 Software Versions (CC 2024)',
    keywords: 'software version adobe indesign photoshop illustrator cc 2024',
    tags: [{ text: 'CRITICAL', type: 'critical' }],
    content: {
      specs: [
        { label: 'InDesign:', value: '19.3 (avoid 18.4, 18.5, anything before 18.2.1)' },
        { label: 'Photoshop:', value: '25.1' },
        { label: 'Illustrator:', value: '28.3' },
        { label: 'Acrobat:', value: '2024.002.20736' }
      ],
      warning: {
        title: 'NEVER USE:',
        text: 'Creative Cloud Storage, CC Libraries, Share for Review, or any Adobe sharing options with PRH assets'
      }
    }
  },
  {
    id: 'file-naming',
    title: '📝 File Naming Convention',
    keywords: 'file naming convention isbn pass pdf indesign',
    tags: [{ text: 'FORMAT', type: 'default' }],
    content: {
      specs: [
        { label: 'Pattern:', value: 'Title_ISBN_Content_Pass_Revision.ext' },
        { label: 'Example:', value: 'AnnaKare_9780123456789_all_1p_r1.indd' }
      ],
      list: [
        '<strong>Title:</strong> Max 8 chars, drop articles (The, A), no spaces',
        '<strong>Content:</strong> all (complete), fm (front matter), tx (text), bm (back matter)',
        '<strong>Pass:</strong> 1p, 2p, 3p, etc.',
        '<strong>Revision:</strong> r1, r2, etc.'
      ]
    }
  },
  {
    id: 'dimensions',
    title: '📏 Dimensions & Margins',
    keywords: 'dimensions trim size bleed safety margins gutter',
    tags: [{ text: 'CONFIRM WITH PRH', type: 'critical' }],
    content: {
      specs: [
        { label: 'Bleed (all sides):', value: '0.125" (1/8" or 9pts)' },
        { label: 'Safety margin:', value: '0.25" from trim edge' },
        { label: 'Gutter safety:', value: '0.25" on both sides (varies by printer)' },
        { label: 'Important details from gutter:', value: 'Minimum 0.5"' }
      ]
    }
  },
  {
    id: 'color',
    title: '🎨 Color Specifications',
    keywords: 'color cmyk rgb spot pantone black rich grayscale',
    tags: [
      { text: '1-COLOR', type: 'default' },
      { text: '2-COLOR', type: 'default' },
      { text: '4-COLOR', type: 'default' }
    ],
    content: {
      specs: [
        { label: 'CMYK Colorspace:', value: 'GRACoL 2013' },
        { label: 'RGB Colorspace:', value: 'Adobe RGB (1998)' },
        { label: 'Max Ink (Uncoated):', value: '280%' },
        { label: 'Max Ink (Coated):', value: '320%' },
        { label: 'Rich Black:', value: 'C:70% M:60% Y:30% K:100%' },
        { label: 'Body type black:', value: '100K ONLY (never rich black)' },
        { label: 'Minimum tint:', value: '4% per separation' },
        { label: 'Spot Colors:', value: 'Use Pantone+ Color V4 libraries' }
      ],
      warning: {
        title: 'CRITICAL:',
        text: 'All spot colors MUST use exact names across Photoshop, Illustrator, InDesign. "Pantone 300 CV" ≠ "Pantone 300 CVC"'
      }
    }
  },
  {
    id: 'image-resolution',
    title: '🖼️ Image Resolution',
    keywords: 'resolution dpi ppi image quality halftone line art',
    tags: [],
    content: {
      specs: [
        { label: 'Halftone images (photos, 4-color):', value: '300 dpi minimum at reproduction size' },
        { label: 'Halftone preferred:', value: '400 dpi+ for flexibility' },
        { label: 'Line art (vector):', value: 'No resolution limit (keep as vector!)' },
        { label: 'Line art (bitmap):', value: '1200 dpi at reproduction size' },
        { label: 'Bitmap acceptable range:', value: '600-1200 dpi (higher = better)' }
      ]
    }
  },
  {
    id: 'fonts',
    title: '🔤 Font Requirements',
    keywords: 'fonts opentype truetype postscript hand lettering type',
    tags: [{ text: 'CRITICAL', type: 'critical' }],
    content: {
      warning: {
        title: 'FORBIDDEN:',
        text: 'PostScript Type 1, OpenType SVG, Color Fonts, Variable Fonts, Apple Color Emoji, Adobe Fonts from CC'
      },
      list: [
        '<strong>Accepted:</strong> OpenType and TrueType only',
        '<strong>Must submit font list</strong> to PRH before starting',
        '<strong>Minimum reversed type:</strong> 8pt',
        '<strong>Black type:</strong> 100K only',
        '<strong>4-color type tints:</strong> Max 3 colors, 8pt minimum (4 colors for large display only)',
        '<strong>Hand lettering black:</strong> 100K breakout',
        '<strong>Hand lettering size:</strong> Not smaller than 8pt equivalent',
        '<strong>Reversed hand lettering:</strong> 1pt minimum stroke width'
      ]
    }
  },
  {
    id: 'file-types',
    title: '📄 Accepted File Types',
    keywords: 'file types psd tif jpg ai eps pdf accepted formats',
    tags: [],
    content: {
      specs: [
        { label: 'Halftone (preferred):', value: 'PSD, TIF' },
        { label: 'Halftone (acceptable):', value: 'Hi-res JPG' },
        { label: 'Vector (preferred):', value: 'Native AI' },
        { label: 'Vector (acceptable):', value: 'EPS, editable PDF' },
        { label: '2-color spot:', value: 'DCS EPS (submit test files)' }
      ],
      warning: {
        title: 'FORBIDDEN:',
        text: 'Word, PowerPoint, Keynote, RAW, 16-bit images'
      },
      list: [
        'PNG/PDF may be acceptable (PRH will review)',
        'Keep layered when possible',
        'Do NOT embed images in InDesign—always link',
        'Each image = separate file (no multiple images per file)'
      ]
    }
  },
  {
    id: 'indesign-prefs',
    title: '⚙️ InDesign Preferences',
    keywords: 'indesign settings typography hyphenation justification ligatures',
    tags: [{ text: 'REQUIRED', type: 'default' }],
    content: {
      list: [
        '<strong>✓ Use Typographer\'s Quotes</strong>',
        '<strong>✓ Apply Leading to Entire Paragraphs</strong>',
        '<strong>Composer:</strong> Adobe Single-line Composer',
        '<strong>Hyphenation:</strong> 5/2/3/2 or 6/3/3/2',
        '<strong>Max hyphens in stack:</strong> 2',
        '<strong>Ligatures:</strong> ON for serif body text',
        '<strong>Substituted fonts:</strong> Highlight in pink'
      ]
    }
  },
  {
    id: 'typography',
    title: '📖 Typography Standards',
    keywords: 'typography standards ellipses dashes fractions quotes widows orphans',
    tags: [],
    content: {
      list: [
        '<strong>Em dashes:</strong> No space before/after (Shift-Option-hyphen)',
        '<strong>En dashes:</strong> For ranges (option-hyphen): 1952–1969',
        '<strong>Ellipses:</strong> Don\'t break, don\'t start line with them',
        '<strong>Fractions:</strong> Use case fractions (¾)',
        '<strong>Quotes:</strong> Curly quotes throughout, nested quotes may need kerning',
        '<strong>Inches/Feet:</strong> Straight quotes (Control-Shift-quote, Control-quote)',
        '<strong>Widows:</strong> NOT allowed (last line alone at top of page)',
        '<strong>Orphans:</strong> Allowed if 4+ characters including punctuation',
        '<strong>Forced returns:</strong> Use soft return (Shift-Return) after word space'
      ]
    }
  },
  {
    id: 'page-makeup',
    title: '📑 Page Makeup Standards',
    keywords: 'page makeup space breaks subheads extracts page depth',
    tags: [],
    content: {
      list: [
        '<strong>Space breaks:</strong> Min 2 lines above/below. At page edge, hold with 3 bullets/rule',
        '<strong>Subheads:</strong> Can start page, need 2 lines below if at bottom',
        '<strong>Extracts:</strong> No space above at top, no space below at bottom',
        '<strong>Page depth:</strong> Stay consistent. Max 3 non-standard spreads in a row',
        '<strong>Running 1 line:</strong> Allowed long or short if necessary, but be consistent',
        '<strong>Do NOT use:</strong> Vertical Justification in Text Frame Options'
      ]
    }
  },
  {
    id: 'workflow',
    title: '🔄 Production Workflow',
    keywords: 'passes workflow 1p 2p production stages',
    tags: [],
    content: {
      specs: [
        { 
          label: 'Sample Layouts:', 
          value: 'All design elements, export PDF in spreads with slug showing style names' 
        },
        { 
          label: '1P (First Pass):', 
          value: 'Complete book with copyedited manuscript, all art in place, pagination confirmed' 
        },
        { 
          label: '2P/3P/etc:', 
          value: 'Corrected pages, image adjustments swapped in' 
        },
        { 
          label: 'Print-ready:', 
          value: 'Final InDesign package with fonts/images, printer\'s PDF settings applied' 
        }
      ],
      warning: {
        title: '',
        text: 'Always include PDFs with packaged InDesign submissions'
      }
    }
  },
  {
    id: 'idtt',
    title: '📝 IDTT Files & PRH Styles',
    keywords: 'idtt styles penguin markup language pml',
    tags: [],
    content: {
      list: [
        'IDTT = PRH\'s proprietary text format from Word conversion',
        'Eliminates Word formatting, optimizes for typesetting',
        '<strong>Do NOT rename</strong> style names from IDTT file',
        'Can edit style specs, create new styles, delete unused',
        'Includes special character styles: &lt;dcrit&gt;, &lt;emoji&gt;, &lt;cyr&gt;, &lt;frac&gt;, &lt;grk&gt;, &lt;heb&gt;, &lt;lang&gt;, &lt;sym&gt;',
        'Tables import as InDesign tables',
        'Footnotes remain linked'
      ]
    }
  }
];
