import soozeer from "../assets/projects/soozeer.webp";
import Shaup from '../assets/projects/e-store.webp'
// import Unscramble from '../assets/projects/unscramble.webp'
// import myNoet from '../assets/projects/mynoet.webp'
import moovees from '../assets/projects/moovees.webp'
// import doTaska from '../assets/projects/dotaska.webp'
import foodsco from '../assets/projects/foodsco.webp'
import Lokateur from '../assets/projects/lokateur.webp'
import splitter from '../assets/projects/splitter.webp'
import Genotype from '../assets/projects/gmc.webp'
import Techkare from '../assets/projects/techkare.webp'
import Kickrs from '../assets/projects/kickrs.webp'
import checkleest from '../assets/projects/checkleest.webp'
import walletity from '../assets/projects/walletity.webp'

export const PROJECTS = [

    {
        title: "soozeer",
        image: soozeer,
        description: "A dynamic and interactive social media platform built with React, Redux Toolkit, React Query, and Supabase. Featuring seamless state management, real-time updates, and secure user authentication, this platform delivers a modern and scalable social experience. Connect, share, and engage like never before! 🚀",
        tag: ["ReactJS", "Tanstack Query", "Redux Toolkit", "TailwindCSS", "Supabase"],
        url: "https://soozeer.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/soozeer",
        features: [
            "Real-time posts with Supabase subscriptions",
            "User authentication with email and social providers",
            "Like, comment, and follow functionality",
            "Responsive design for all devices",
            "Profile image upload and cloud storage integration"
        ],
        group: ["web applications", "featured"],
        construction: false
    },
    {
        title: "wrotenote",
        image: "https://res.cloudinary.com/dgmpx8acb/image/upload/v1775551538/Screenshot_2026-04-07_at_09.42.14_onwl34.png",
        description: "Wrotenote is an application meticulously crafted and thoughtfully designed to provide users with a swift and seamless platform for capturing their ideas and thoughts with exceptional ease and efficiency, unencumbered by unnecessary complexities.",
        tag: ["ReactJS", "TailwindCSS", "Tanstack Query", "Redux Toolkit", "Supabase"],
        url: "https://wrotenote.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/noet-app",
        features: [
            "Create, edit, and delete notes",
            "Color-coded notes for organization",
            "Pin important notes to the top",
            // "Archive and trash functionality",
            "Real-time sync across devices"
        ],
        group: ["web applications", "featured"],
        construction: false
    }, {
        title: "TradrJourney",
        image: "https://ik.imagekit.io/btlflc5goc/tradrjourney/tradrjourney.png?updatedAt=1777030242968",
        description: "TradrJourney is a minimalist, high-performance trade journal for disciplined traders. It transforms raw data into actionable insights through interactive analytics and a visual calendar, stripping away distractions to focus on pattern recognition and performance mastery. Whether you day trade or invest long-term, it's your essential companion for data-driven growth.",
        tag: ["NextJs", "TailwindCSS" ,"Supabase"],
        url: "https://tradrjourney.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/journii",
        features: [
            "Interactive analytics dashboard with charts",
            "Visual trading calendar with performance indicators",
            "Manual trades entry",
            "Track win rate, profit factor, and other key metrics",
            "Export reports for review and analysis"
        ],
        group: ["web applications", "featured"],
        construction: false
    },
    {
        title: "Shaup",
        image: Shaup,
        description: "An Online Shopping platform to demo a seamless shopping experience. It features a user-friendly interface, allowing customers to browse products, add items to their cart, and proceed to checkout with ease. The platform is designed to enhance the online shopping experience, making it efficient and enjoyable.",
        tag: ["ReactJS", "TailwindCSS", "API", "Motion"],
        url: "https://shaup.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/e-store",
        features: [
            "Product catalog with categories and filters",
            "Shopping cart with quantity management",
            "Checkout process with form validation",
            "Smooth animations and transitions",
            "Responsive design for mobile shopping"
        ],
        group: ["web applications"],
        construction: false
    },
    {
        title: "Prizquiz",
        image: "https://res.cloudinary.com/dgmpx8acb/image/upload/v1775551084/Screenshot_2026-04-07_at_09.35.41_dayv0m.png",
        description: "A fun and interactive word game where players unscramble letters to form words. Built with ReactJS, it offers a clean interface and engaging gameplay.",
        tag: ["ReactJS", "TailwindCSS", "API"],
        url: "https://prizquiz.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/priz",
        features: [
            "Random word generation with varying difficulty",
            "Timer-based gameplay for added challenge",
            "Score tracking and high scores",
            "Hint system for challenging words",
            "Clean and intuitive user interface"
        ],
        group: ["web applications"],
        construction: false
    },
    {
        title: "bill splitter",
        image: splitter,
        description: "A user-friendly web application designed to simplify splitting bills between two or more people, including optional tip calculations. Built with HTML, CSS, and JavaScript, it offers a clean and intuitive interface for quick and accurate bill division.",
        tag: ["Html", "CSS", "Javascript"],
        url: "https://splitify.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/bill-splitter-app",
        features: [
            "Split bills between multiple people",
            "Custom tip percentage calculation",
            "Itemized bill splitting option",
            // "Real-time calculation updates",
            // "Printable summary of splits"
        ],
        group: ["web applications"],
        construction: false
    },
    {
        title: "moovees",
        image: moovees,
        description: "A platform built with ReactJS that integrates TMDB's API to display movie details, trailers, ratings, and recommendations. Designed for ease of use, it offers a clean and efficient way to explore films.",
        tag: ["ReactJS", "TailwindCSS", "Appwrite"],
        url: "https://moovees.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/movie-app",
        features: [
            // "Browse movies by genre, popularity, and release date",
            "Search movies by title or keyword",
            "View detailed movie information ",
            // "Save favorite movies to watchlist",
            // "User ratings and reviews with Appwrite backend"
        ],
        group: ["websites"],
        construction: false
    },
    // {
    //   title: "dotaska",
    //   image: doTaska,
    //   description: "A task management application that allows users to create, edit, and delete tasks. Built with ReactJS, it provides a clean interface and efficient navigation.",
    //   tag: ["ReactJS", "TypeScript", "TailwindCSS", "Motion"],
    //   url: "https://dotaska.netlify.app/",
    //   group: "web applications",
    //   construction: false
    // },
    {
      title: "foodsco",
      image: foodsco,
      description: "This is a website that could be scaled for delivering fresh, high-quality ingredients and delicious dishes to your doorstep. From classic favorites to exciting new flavors, our culinary experts ensure every meal meets the highest standards of taste and quality with unmatched convenience.",
      tag: ["ReactJS", "TailwindCSS"],
      url: "https://foodsc.netlify.app/",
      sourceUrl: "https://github.com/AkhatorEnosa/foodsco",
      features: [
        "Browse menu items with categories",
        // "Add items to cart with customization options",
        // "Delivery address and time selection",
        // "Order tracking and history",
        "Responsive design for all devices"
      ],
      group: ["websites"],
      construction: false
    },
    {
        title: "lokateur",
        image: Lokateur,
        description: "A web application is a geolocation tool that converts IP addresses into detailed location data, including city, country, time zone, and currency. Built with precision and user-friendliness in mind, it provides accurate and instant results for developers, businesses, and curious users alike.",
        tag: ["ReactJS", "TailwindCSS", "API"],
        url: "https://lokateur.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/lokateur",
        features: [
            "IP address lookup with detailed location data",
            "Display city, country, timezone, and currency",
            "Map visualization of IP location",
            "Batch IP lookup support",
            "API integration for developers"
        ],
        group: ["web applications"],
        construction: false
    },
    {
        title: "kickrs",
        image: Kickrs,
        description: "A sleek and responsive product page designed to showcase items with detailed descriptions, and high-quality images. Built to enhance the shopping experience, it ensures seamless navigation and quick purchasing decisions.",
        tag: ["ReactJS", "TailwindCSS"],
        url: "https://kickrs.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa//product-page",
        features: [
            "Product image gallery with zoom",
            // "Size and color selection",
            // "Add to cart functionality",
            // "Related products recommendations",
            "Mobile-optimized shopping experience"
        ],
        group: ["web applications"],
        construction: false
    },
    // {
    //     title: "unscramble",
    //     image: Unscramble,
    //     description: "A fun and interactive word game where players unscramble letters to form words. Built with ReactJS, it offers a clean interface and engaging gameplay.",
    //     tag: ["ReactJS", "CSS", "API"],
    //     url: "https://akhatorenosa.github.io/unscramble-game/",
    //     group: "web applications",
    //     construction: false
    // },
    {
        title: "genotype match checker",
        image: Genotype,
        description: "The idea that birthed this project is to assist couples in determining if their genotypes are compatible for their future children. Designed with simplicity and accuracy in mind, it provides quick insights to support informed family planning decisions.",
        tag: ["Html", "CSS", "Javascript"],
        url: "https://akhatorenosa.github.io/genotype_match_checker",
        sourceUrl: "https://github.com/AkhatorEnosa/genotype_match_checker",
        features: [
            "Select genotypes for both partners",
            "Instant compatibility analysis",
            "Detailed explanation of results",
            "Probability breakdown for children's genotypes",
            // "Educational information about genotypes"
        ],
        group: ["web applications"],
        construction: false
    },
    {
        title: "techkare",
        image: Techkare,
        description: "A centralized platform for managing and displaying patient data, designed to streamline workflows and improve care delivery. Built with ReactJS and integrated with a robust API, it ensures seamless functionality.",
        tag: ["html", "css", "javascript", "TailwindCSS", "API"],
        url: "https://techkare.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/techcare",
        features: [
            "Patient data management dashboard",
            // "Search and filter patient records",
            // "Add, edit, and delete patient information",
            // "Appointment scheduling system",
            // "Secure data handling with API integration"
        ],
        group: ["web applications"],
        construction: false
    },
    {
        title: "checkleest",
        image: checkleest,
        description: "Micro interactions for a Todo checklist designed by @pixelbyayo on X",
        tag: ["Typescript", "ReactJS", "TailwindCSS", "Motion"],
        url: "https://checkleest.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/checklist",
        features: [
            "Smooth checkbox animations",
            "Strikethrough completed items",
            "Add and delete todo items",
            // "Progress indicator",
            "Satisfying micro-interactions"
        ],
        group: ["micro interactions"],
        construction: false
    },
    {
        title: "walletity",
        image: walletity,
        description: "A wallet with card micro interactions inspired by @UIbyBiba on X",
        tag: ["Typescript", "ReactJS", "TailwindCSS", "Motion"],
        url: "https://walletity.netlify.app/",
        sourceUrl: "https://github.com/AkhatorEnosa/wallet",
        features: [
            "3D card flip animations",
            "Add and remove cards from wallet",
            "Card detail view with animations",
            "Smooth transitions between states",
            "Responsive card layouts"
        ],
        group: ["micro interactions"],
        construction: false
    },
    // {
    //     title: "space tour travel",
    //     image: space,
    //     description: "This is a space tourism website offering suborbital flights, orbital adventures, and lunar voyages with top providers like SpaceX and Virgin Galactic. Experience weightlessness, Earth’s curvature, and cosmic wonders with safe, curated packages for thrill-seekers. Book your stellar journey today.",
    //     tag: ["html", "CSS", "javascript"],
    //     url: "https://spacetourtravel.netlify.app/",
    //     group: "websites",
    //     construction: true
    // },
]