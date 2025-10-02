# PRH Technical Guidelines - Project Overview

This repository contains two versions of the PRH Technical Guidelines reference:

## 1. Original HTML Version
**File:** `prh_tech_guide.html`

A single-file HTML implementation with embedded CSS and JavaScript. This version is fully self-contained and can be opened directly in any web browser.

### Features:
- Searchable guidelines
- Collapsible sections
- Expand/Collapse all functionality
- No dependencies required

## 2. React Application Version
**Directory:** `react-app/`

A modern React application built with Vite, featuring the same content reorganized into a component-based architecture.

### Features:
- ✅ All original functionality preserved
- ✅ Modern component architecture
- ✅ Better code organization and maintainability
- ✅ Fast development with Vite HMR
- ✅ Production-ready build system
- ✅ Separated data from presentation logic

### Quick Start:
```bash
cd react-app
npm install
npx vite
```

Then open http://localhost:5173/

## Conversion Summary

The HTML file has been successfully converted to a React application with the following structure:

### Components Created:
1. **Header** - Page header with title
2. **SearchBox** - Search input with real-time filtering
3. **ExpandControls** - Expand/collapse all buttons
4. **GuidelineSection** - Individual guideline section component

### Data Layer:
- **guidelinesData.js** - All content extracted into a structured JavaScript data file

### Styling:
- Component-scoped CSS files for better maintainability
- Global styles in `index.css`
- Preserved original visual design

### State Management:
- Search term state for filtering
- Expanded sections state for accordion functionality
- Auto-expand when searching (with length > 2 chars)

## Which Version Should I Use?

### Use the HTML version if:
- You need a simple, standalone file
- No build process is desired
- Quick deployment without dependencies

### Use the React version if:
- You want to extend or modify the application
- You need a modern development workflow
- You plan to integrate with other React applications
- You want better code organization and maintainability

## Development

Both versions contain the same content and functionality. The React version provides a better foundation for future enhancements and maintenance.
