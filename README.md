# Vijaykumar Nagineni - Political Profile Website

A modern, dynamic, and fully responsive political profile website built with React.js for **Vijaykumar Nagineni**, National Coordinator of Kamgar & Karamchari Congress (KKC) and Telangana State In-Charge.

![Congress Party Colors](https://img.shields.io/badge/Saffron-%23EE5A1C-orange) ![Green](https://img.shields.io/badge/Green-%23166A2F-green) ![White](https://img.shields.io/badge/White-%23FFFFFF-white)

## 🎯 About

This website showcases the political career, leadership roles, and social justice initiatives of Vijaykumar Nagineni, a prominent labour-wing leader affiliated with the Indian National Congress. The site focuses on his work championing the rights of unorganised workers and promoting social welfare across Telangana.

## 🎨 Design Philosophy

The website follows **Indian National Congress brand identity** with:
- **Official Colors**: Saffron (#EE5A1C), White (#FFFFFF), Green (#166A2F)
- **Modern UI/UX**: Smooth animations, responsive grids, and interactive elements
- **Premium Feel**: Professional political leadership ambience
- **Accessibility**: Mobile-first responsive design

## ✨ Features

### Key Sections

1. **Hero Section**
   - Dynamic introduction with animated stats
   - Call-to-action buttons
   - Tricolor wave design element
   - Leadership taglines and credentials

2. **About Section**
   - Political background and affiliations
   - Congress party connections (KKC, INC)
   - Core values cards with icons
   - Detailed information about his role

3. **Leadership & Roles**
   - KKC National Coordinator responsibilities
   - Telangana State In-Charge duties
   - Social Justice leadership
   - Key responsibilities for each role

4. **Political Agenda & Initiatives**
   - Unorganised Workers' Rights
   - MGNREGA & Rural Employment
   - Street Vendors Protection
   - Gig & Platform Workers welfare
   - Social Security Expansion
   - Labour Mobilization

5. **Gallery & Media**
   - Political event documentation
   - Campaign photos (placeholder icons)
   - Modal preview functionality
   - Categorized by event types

6. **Contact Section**
   - Volunteer form with validation
   - Success state feedback
   - Multiple contact purposes
   - Call-to-action for public engagement

7. **Footer**
   - Quick navigation links
   - Party affiliations
   - Social media integration
   - Copyright information

## 🛠️ Tech Stack

- **Framework**: React 18 with Vite
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Scroll Effects**: React Intersection Observer
- **Styling**: Pure CSS with CSS Variables
- **Typography**: Inter font family

## 📦 Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd c:\Users\hp\OneDrive\Desktop\new clients\vijayakumar
   ```

2. **Install dependencies** (already done)
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173/
   ```

## 🏗️ Project Structure

```
vijayakumar/
├── src/
│   ├── components/
│   │   ├── Header.jsx                 # Navigation header
│   │   ├── Header.css
│   │   ├── HeroSection.jsx            # Landing hero section
│   │   ├── HeroSection.css
│   │   ├── AboutSection.jsx           # Political background
│   │   ├── AboutSection.css
│   │   ├── RolesSection.jsx           # Leadership positions
│   │   ├── RolesSection.css
│   │   ├── InitiativesSection.jsx     # Policy initiatives
│   │   ├── InitiativesSection.css
│   │   ├── GallerySection.jsx         # Event gallery
│   │   ├── GallerySection.css
│   │   ├── ContactSection.jsx         # Contact form
│   │   ├── ContactSection.css
│   │   ├── Footer.jsx                 # Site footer
│   │   └── Footer.css
│   ├── pages/
│   │   ├── HomePage.jsx               # Main page assembly
│   │   └── HomePage.css
│   ├── App.jsx                        # Root component
│   ├── App.css                        # Global styles
│   ├── main.jsx                       # Entry point
│   └── index.css                      # Base styles
├── index.html                         # HTML template
├── package.json
└── README.md
```

## 🎨 Design System

### Color Palette
```css
--congress-saffron: #EE5A1C;
--congress-white: #FFFFFF;
--congress-green: #166A2F;
--saffron-gradient: linear-gradient(135deg, #EE5A1C 0%, #ff7640 100%);
--green-gradient: linear-gradient(135deg, #166A2F 0%, #1f8c3f 100%);
--tricolor-gradient: linear-gradient(180deg, #EE5A1C 0%, #FFFFFF 50%, #166A2F 100%);
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: 700-800 weight
- **Body**: 400-500 weight
- **Responsive scales**: Mobile-first approach

### Components
- **Buttons**: Rounded (50px), gradient backgrounds, ripple effect
- **Cards**: 16px border-radius, elevation on hover
- **Shadows**: 4-level shadow system (sm, md, lg, xl)
- **Animations**: Smooth transitions (0.3s ease)

## 📱 Responsive Design

- **Desktop**: Full 12-column grid layout
- **Tablet** (< 968px): 2-column grid, collapsible menu
- **Mobile** (< 768px): Single column, stacked layout
- **Small Mobile** (< 480px): Optimized spacing and font sizes

## 🎭 Animations & Interactions

- **Scroll Animations**: Fade-in and slide-in effects using Intersection Observer
- **Hover Effects**: Card elevation, button transformations
- **Loading States**: Staggered animations for lists
- **Modal**: Gallery image preview with backdrop
- **Smooth Scroll**: Section navigation from header

## 🔍 SEO Optimization

- **Meta Tags**: Description, keywords, author
- **Semantic HTML**: Proper heading hierarchy
- **Alt Text**: Icon descriptions for accessibility
- **Fast Load Times**: Optimized Vite build
- **Mobile-First**: Responsive design best practices

## 💡 Key Features

✅ **Fully Responsive** - Works on all devices  
✅ **Modern Animations** - Framer Motion integration  
✅ **Interactive UI** - Hover effects and smooth transitions  
✅ **Congress Branding** - Official party colors throughout  
✅ **Contact Form** - With validation and success state  
✅ **Gallery Modal** - Preview functionality  
✅ **Smooth Navigation** - Scroll-to-section from header  
✅ **SEO Ready** - Meta tags and semantic HTML  
✅ **Fast Performance** - Vite-powered development  
✅ **Clean Code** - Modular component architecture  

## 📝 Content Overview

### Leadership Positions
1. **KKC National Coordinator** - National-level coordination
2. **Telangana State In-Charge** - State-wide organization
3. **Social Justice Leader** - Dalit wing participation

### Political Initiatives
1. **Unorganised Workers' Rights** - 45 crore workers advocacy
2. **MGNREGA Support** - 100-day employment guarantee
3. **Street Vendor Protection** - 2014 Act implementation
4. **Gig Workers Welfare** - Platform worker social security
5. **Social Security Expansion** - Health, pension, insurance
6. **Labour Mobilization** - Union formation and support

## 🚀 Deployment

To build for production:

```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready for deployment to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## 🤝 Contributing

This is a political profile website. For updates or corrections to biographical information:
1. Verify information accuracy
2. Maintain Congress party branding
3. Follow existing design patterns
4. Test responsiveness

## 📄 License

© 2026 Vijaykumar Nagineni. All rights reserved.

## 🔗 Links

- **Indian National Congress**: [https://www.inc.in](https://www.inc.in)
- **Kamgar & Karamchari Congress**: [https://www.kkcindia.co.in](https://www.kkcindia.co.in)

---

**Built with ❤️ for Worker Welfare and Social Justice**

*A proud member of the Indian National Congress family*
