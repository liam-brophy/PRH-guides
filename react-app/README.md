# PRH Technical Guidelines - React App

A modern React application conversion of the PRH Technical Guidelines reference site.

## Features

- 🔍 **Live Search**: Search through all guidelines instantly
- 📖 **Collapsible Sections**: Expand/collapse individual sections or all at once
- 🎨 **Modern UI**: Clean, responsive design with smooth animations
- 📱 **Mobile Friendly**: Works great on all screen sizes
- ⚡ **Fast**: Built with Vite for lightning-fast development and builds

## Project Structure

```
react-app/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # Page header
│   │   ├── SearchBox.jsx    # Search input component
│   │   ├── ExpandControls.jsx  # Expand/Collapse buttons
│   │   └── GuidelineSection.jsx  # Individual guideline section
│   ├── data/
│   │   └── guidelinesData.js  # All guidelines content
│   ├── App.jsx              # Main app component
│   ├── App.css              # App-level styles
│   ├── index.css            # Global styles
│   └── main.jsx             # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the react-app directory:
   ```bash
   cd react-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx vite
   ```

4. Open your browser to `http://localhost:5173/`

## Available Scripts

- `npm run dev` or `npx vite` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **CSS** - Component-scoped styling

## Conversion Notes

This React application is a conversion of the original `prh_tech_guide.html` file with the following improvements:

- Component-based architecture for better maintainability
- Reactive state management for search and expand/collapse functionality
- Separated data from presentation logic
- Modular CSS for each component
- Optimized performance with React hooks (useState, useMemo)
- Auto-expand sections when searching

## Original HTML File

The original HTML file (`prh_tech_guide.html`) is still available in the parent directory for reference.


## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
