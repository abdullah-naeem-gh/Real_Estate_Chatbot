# VistaHaven - Real Estate Website

A modern, responsive real estate website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. This project converts the original Framer template into a fully functional React application.

## Features

- 🏠 **Luxury Property Showcase** - Beautiful property listings with high-quality images
- 📱 **Responsive Design** - Optimized for all devices and screen sizes
- ⚡ **Fast Performance** - Built with Next.js for optimal loading speeds
- 🎨 **Smooth Animations** - Framer Motion animations for enhanced user experience
- 🔍 **Property Search & Filtering** - Advanced filtering and sorting capabilities
- 📄 **Dynamic Property Pages** - Individual pages for each property with detailed information
- 📧 **Contact Forms** - Interactive contact and tour scheduling forms
- 🎯 **SEO Optimized** - Meta tags and structured data for better search visibility

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Heroicons (SVG)
- **Images**: Next.js Image Optimization

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   └── properties/        # Property pages
│       ├── page.tsx       # Properties listing
│       └── [slug]/        # Dynamic property pages
│           └── page.tsx
├── components/            # React components
│   ├── Hero.tsx          # Hero section
│   ├── Navigation.tsx    # Navigation bar
│   ├── PropertiesSection.tsx # Properties showcase
│   ├── AboutSection.tsx  # About section
│   ├── ContactSection.tsx # Contact form
│   ├── Footer.tsx        # Footer
│   ├── PropertyDetails.tsx # Property detail page
│   ├── PropertiesListing.tsx # Properties listing page
│   └── index.ts          # Component exports
├── lib/                   # Utility functions
└── types/                 # TypeScript type definitions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Features Overview

### Home Page
- Hero section with property showcase
- Featured properties grid
- About section with company information
- Contact form with validation
- Responsive navigation

### Properties
- Property listing with filtering and sorting
- Individual property detail pages
- Image galleries
- Property specifications
- Contact agent functionality

### Animations
- Smooth page transitions
- Scroll-triggered animations
- Hover effects
- Loading animations

## Customization

### Adding New Properties
1. Add property data to the properties object in `/src/app/properties/[slug]/page.tsx`
2. Add corresponding images to the public directory
3. Update the properties array in components as needed

### Styling
- Modify Tailwind classes in components
- Update color scheme in `tailwind.config.js`
- Add custom CSS in `globals.css`

### Content
- Update text content directly in component files
- Modify metadata in `layout.tsx`
- Update property information in the properties data

## Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Railway**

For Vercel deployment:
```bash
npm run build
# Deploy to Vercel
```

## Performance

- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Optimized bundle size
- Fast page transitions
- Responsive images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team or create an issue in the repository.