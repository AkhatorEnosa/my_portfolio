# Osakhogba Akhator - Frontend Developer Portfolio

A modern, responsive portfolio website showcasing frontend development skills and projects. Built with React, TypeScript, and Tailwind CSS, featuring smooth animations, dark/light mode, and interactive project showcases.

## 🌐 Live Demo

[Visit Portfolio](https://akhatorosa.netlify.app)

## ✨ Features

- **Dark/Light Mode** – Smooth theme switching with system preference detection and localStorage persistence
- **Responsive Design** – Optimized for all devices (mobile, tablet, desktop)
- **Interactive Project Modals** – Click any project card to view detailed descriptions, features, tech stack, and live/source links
- **Smooth Animations** – Powered by Framer Motion for engaging micro-interactions and page transitions
- **Project Filtering** – Filter projects by category (web applications, websites, micro interactions, featured)
- **Lazy Loading** – Native image lazy loading for improved performance
- **Accessibility** – ARIA labels, keyboard navigation, semantic HTML, and screen reader support
- **TypeScript** – Full type safety throughout the application
- **SEO Optimized** – Google Search Console verified with proper meta tags

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 19, TypeScript |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS, PostCSS |
| **Animations** | Framer Motion |
| **Routing** | React Router v7 |
| **UI Components** | Material-UI (MUI) |
| **Icons** | Bootstrap Icons, MUI Icons |
| **Code Quality** | ESLint, TypeScript ESLint |

## 📁 Project Structure

```
my_portfolio/
├── public/                    # Static assets
├── src/
│   ├── assets/                # Images, favicons, and static files
│   │   ├── favicon/           # Site favicon and logo
│   │   ├── gallery/           # Personal photos for gallery section
│   │   ├── projects/          # Project screenshots
│   │   └── files/             # CV/resume PDFs
│   ├── components/            # Reusable UI components
│   │   ├── CursorTracker.tsx  # Custom cursor effect
│   │   ├── Modal.tsx          # Gallery image modal
│   │   ├── NavLink.tsx        # Navigation link component
│   │   ├── ProjectCard.tsx    # Project card with click-to-open modal
│   │   ├── ProjectModal.tsx   # Detailed project view modal
│   │   ├── ServiceCard.tsx    # Service offering card
│   │   ├── Skills.tsx         # Skill badge component
│   │   ├── SocialLink.tsx     # Social media link
│   │   └── TabButton.tsx      # Project filter tab button
│   ├── constants/             # Data files (projects, skills, links)
│   │   ├── backend.ts         # Backend technologies list
│   │   ├── frameworks.ts      # Frontend frameworks list
│   │   ├── gallery.ts         # Gallery images data
│   │   ├── languages.ts       # Programming languages list
│   │   ├── navlinks.ts        # Navigation links
│   │   ├── projects.ts        # Projects data with features
│   │   ├── services.ts        # Services offered
│   │   ├── sociallinks.ts     # Social media links
│   │   ├── softskills.ts      # Soft skills list
│   │   ├── tabs.ts            # Project filter tabs
│   │   └── tools.ts           # Developer tools list
│   ├── context/               # React Context for global state
│   │   └── AppContext.tsx     # Theme, scroll, and tab state
│   ├── sections/              # Page sections
│   │   ├── Faq.tsx            # FAQ section
│   │   ├── Left.tsx           # Hero section (sticky sidebar)
│   │   ├── Navbar.tsx         # Navigation bar
│   │   └── Right.tsx          # Main content area
│   ├── App.tsx                # Main application component
│   ├── index.css              # Global styles and Tailwind
│   ├── main.tsx               # Application entry point
│   └── vite-env.d.ts          # Vite type declarations
├── index.html                 # HTML entry point
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
└── eslint.config.js           # ESLint configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AkhatorEnosa/my_portfolio.git
   cd my_portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory ready for deployment to any static hosting (Netlify, Vercel, GitHub Pages, etc.).

### Preview Production Build

```bash
npm run preview
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot module replacement |
| `npm run build` | Build for production (optimized and minified) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 📱 Site Sections

| Section | Description |
|---------|-------------|
| **Hero** | Introduction with animated logo, name, and navigation |
| **About** | Personal story, background, and developer journey |
| **Services** | What I can do for you (web development, UI/UX, etc.) |
| **Skills** | Technical skills (languages, frameworks, tools) and soft skills |
| **Projects** | Portfolio with category filtering and detailed modals |
| **Gallery** | Personal photos and visual work |
| **FAQ** | Frequently asked questions |
| **Contact** | Call to action with email link |

## 🎨 Customization

### Adding a New Project

Edit `src/constants/projects.ts` and add a new project object:

```typescript
{
    title: "Project Name",
    image: projectImage, // import the image first
    description: "Detailed description of the project.",
    tag: ["React", "TypeScript", "TailwindCSS"],
    url: "https://project-url.com",
    sourceUrl: "https://github.com/your-username/project-repo",
    features: [
        "Feature 1 description",
        "Feature 2 description",
        "Feature 3 description"
    ],
    group: ["web applications", "featured"], // categories
    construction: false
}
```

### Changing Theme Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Add your custom colors here
      }
    }
  }
}
```

## 🤝 Contributing

This is a personal portfolio project, but feel free to:
- Fork it for your own portfolio
- Submit issues for bugs or suggestions
- Open pull requests with improvements

## 📧 Contact

- **Email:** aosakhogba@gmail.com
- **LinkedIn:** [linkedin.com/in/osakhogba-akhator](https://linkedin.com/in/osakhogba-akhator)
- **GitHub:** [github.com/AkhatorEnosa](https://github.com/AkhatorEnosa)
- **Portfolio:** [osakhogba.netlify.app](https://osakhogba.netlify.app)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by Osakhogba Akhator**

*Frontend Developer | React • TypeScript • Tailwind CSS*