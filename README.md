# Product Management System

A modern, responsive product management application built with React, TypeScript, and Tailwind CSS.

## Features

### ✅ Core Features Implemented

1. **Product List Display**
   - List view (table format) with sortable columns
   - Card view (grid format) with responsive design
   - Toggle between views seamlessly

2. **Search with Debounce**
   - Real-time search by product name
   - 500ms debounce for optimal performance
   - Instant results without overwhelming the system

3. **Add & Edit Product**
   - Comprehensive form with validation
   - Required fields: Name, Price, Category, Stock
   - Optional field: Description
   - Real-time error messages
   - Modal interface for better UX

4. **Pagination**
   - Smart pagination with 8 items per page
   - Page number navigation
   - Previous/Next buttons
   - Shows current range and total items

## Tech Stack

- **React 19.2.0** - Modern UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Vite** - Fast build tool and dev server

## Project Structure

```
src/
├── components/
│   ├── ProductCard.tsx      # Card view component
│   ├── ProductTable.tsx     # List view component
│   ├── SearchBar.tsx        # Search input with icon
│   ├── Pagination.tsx       # Pagination controls
│   ├── ProductForm.tsx      # Add/Edit form with validation
│   └── ViewToggle.tsx       # View mode switcher
├── hooks/
│   └── useDebounce.ts       # Custom debounce hook
├── types/
│   └── index.ts             # TypeScript interfaces
├── App.tsx                  # Main application component
├── products.json            # Product data
└── main.tsx                 # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd gamyam-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

3. Deploy:
```bash
netlify deploy --prod
```

Or use the Netlify web interface:
- Connect your GitHub repository
- Set build command: `npm run build`
- Set publish directory: `dist`

### Deploy to Render

1. Push your code to GitHub

2. Create a new Web Service on Render

3. Configure:
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Start Command: `npm run preview`

## Features Breakdown

### Form Validation

The product form includes comprehensive validation:
- **Name**: Required, cannot be empty
- **Price**: Required, must be a positive number
- **Category**: Required, cannot be empty
- **Stock**: Required, must be non-negative
- **Description**: Optional field

### Debounced Search

The search functionality uses a custom debounce hook that:
- Waits 500ms after the user stops typing
- Prevents unnecessary filtering operations
- Improves performance and user experience

### Responsive Design

- Mobile-first approach using Tailwind CSS
- Responsive grid for card view (1-4 columns based on screen size)
- Adaptive table for list view with horizontal scroll on mobile
- Touch-friendly buttons and controls

## Data Management

Products are stored in memory during the session. Changes include:
- Adding new products (assigned incremental IDs)
- Editing existing products
- All changes persist until page refresh

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created as part of an interview assignment.

## Author

Developed by Naveen Kumar

---

**Note**: This is a frontend-only application. Product data is managed in memory and will reset on page refresh. For persistent storage, integrate with a backend API.
