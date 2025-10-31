# 3D Motion Portfolio - Deepak Kumar Pradhan

A modern, futuristic 3D motion portfolio website showcasing the work of Deepak Kumar Pradhan, a Full-Stack Software Engineer specializing in Node.js, Express.js, MongoDB, React.js, and Next.js.

## 🌟 Features

- **3D Interactive Hero Section** - Rotating torus with orbiting particles using Three.js and React Three Fiber
- **Smooth Animations** - GSAP-powered scroll-triggered animations throughout
- **Dark Futuristic UI** - Neon-themed interface with glowing gradients and cinematic effects
- **Performance Metrics Timeline** - Scroll-based timeline showcasing backend optimization achievements
- **Interactive Project Cards** - Hover effects on project showcases with 3D depth
- **Responsive Design** - Fully responsive across all devices
- **Contact Form** - Animated form with gradient send button

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **GSAP** - Animation library
- **Tailwind CSS** - Styling
- **React Icons** - Icon library

### Tools
- **Vite** - Build tool and dev server
- **PostCSS** - CSS processing
- **Autoprefixer** - Vendor prefixing

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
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

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📂 Project Structure

```
PORT-FOLIO/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Top navigation bar
│   │   ├── Hero.jsx             # 3D hero section
│   │   ├── TorusScene.jsx       # Three.js 3D scene
│   │   ├── About.jsx            # About section with animated photo
│   │   ├── Experience.jsx       # Timeline of performance metrics
│   │   ├── Projects.jsx         # Project showcase cards
│   │   └── Contact.jsx          # Contact form and social links
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles and Tailwind imports
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind configuration
├── vite.config.js               # Vite configuration
└── README.md                    # This file
```

## 🎨 Customization

### Personal Information

Update the following in the respective component files:

1. **Hero Section** (`src/components/Hero.jsx`)
   - Change name and tagline

2. **About Section** (`src/components/About.jsx`)
   - Update bio and tech stack

3. **Experience Section** (`src/components/Experience.jsx`)
   - Modify metrics and achievements

4. **Projects Section** (`src/components/Projects.jsx`)
   - Add your own projects with descriptions and links

5. **Contact Section** (`src/components/Contact.jsx`)
   - Update social media links and email

### Colors & Theme

Edit `tailwind.config.js` to customize:
- Neon colors (cyan, purple, pink, blue)
- Dark theme colors
- Animation effects

### Fonts

Current fonts used:
- **Orbitron** - Headings (futuristic)
- **Rajdhani** - Body text (clean and modern)

Change fonts in `src/index.css` or replace them in the Google Fonts import.

## 📱 Sections

### 1. Home (Hero)
- 3D rotating torus with orbiting particles
- Smooth text entrance animations
- Call-to-action tagline

### 2. About
- Animated profile photo with gradient border
- Personal bio and tech stack badges

### 3. Experience
- Scroll-based timeline animation
- Performance metrics with icons
- Backend optimization achievements

### 4. Projects
- Interactive project cards
- Hover effects with 3D depth
- GitHub and demo links

### 5. Contact
- Animated contact form
- Social media links
- Gradient send button

## 🎯 Performance Optimization

- Code splitting with Vite
- Optimized Three.js geometries
- GSAP performance-focused animations
- Lazy loading for images
- Responsive image optimization

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Deepak Kumar Pradhan**
- Full-Stack Software Engineer
- Specializing in Node.js, Express.js, MongoDB, React.js, and Next.js

## 🙏 Acknowledgments

- Three.js community for excellent 3D library
- GSAP for powerful animation capabilities
- React Three Fiber for seamless React integration
- Tailwind CSS for rapid UI development

---

Built with ❤️ using React, Three.js, and GSAP

