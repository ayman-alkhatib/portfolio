# My Portfolio

A modern, responsive portfolio website built with React and Vite.

## Features

- Clean and modern design
- Fully responsive layout
- Multiple sections: Hero, About, Projects, Contact
- Smooth scrolling navigation
- Dark/Light mode support

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ayman-alkhatib/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Replace `[Your Name]` with your actual name
   - Update the subtitle and description

2. **About Section** (`src/components/About.jsx`):
   - Update the about text
   - Modify the skills list

3. **Projects Section** (`src/components/Projects.jsx`):
   - Replace placeholder projects with your actual projects
   - Add project links and images as needed

4. **Contact Section** (`src/components/Contact.jsx`):
   - Update email address
   - Add your GitHub and LinkedIn URLs

### Styling

Each component has its own CSS file for easy customization:
- `src/components/Header.css`
- `src/components/Hero.css`
- `src/components/About.css`
- `src/components/Projects.css`
- `src/components/Contact.css`
- `src/components/Footer.css`

## Deployment

To build for production:

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy to any static hosting service like:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

## Technologies Used

- React 19
- Vite
- CSS3
- ESLint

## License

MIT License - feel free to use this template for your own portfolio!

