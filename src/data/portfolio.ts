import { Search, Users, Zap, LayoutGrid, MapPin, Coffee, Briefcase, Globe, Target, Layers, Rocket, Activity } from "lucide-react";

export const portfolioData = {
  personal: {
    name: "Mafu Q. Mbangeni",
    firstName: "Mafu.",
    role: "Software Developer",
    subtitles: [
      "Software Developer & Graphic Designer.",
      "AI Enthusiast",
      "User-Centric Innovator."
    ],
    location: "Johannesburg",
    email: "mafumq@gmail.com",
    resumeUrl: "https://drive.google.com/file/d/1g0r1k8uR4Cb58ut1Ipvor8jRRFVl4aF5/view?usp=sharing",
    heroVideo: "/home/hero.mp4",
    aboutImage: "/profile.jpg",
    aboutImageRatio: "420/525",
    aboutImageCaption: "Mafu, Johannesburg, 2026",
    copyrightYear: new Date().getFullYear(),
  },
  seo: {
    title: "Mafu Q. Mbangeni | Software Developer",
    description: "Software Developer & Graphic Designer based in Johannesburg.",
    aboutTitle: "About, Mafu Q. Mbangeni",
  },
  about: {
    previewBio: "I'm Mafu, a Software Developer based in Johannesburg. I build websites and applications that are not only functional but also visually stunning. With a passion for clean code and user-centric design, I strive to create remarkable digital experiences.",
    heroTitle: "Software Developer & Graphic Designer.",
    heroSkills: [
      "AI Enthusiast",
      "User-Centric Innovator."
    ],
    bio: [
      "I'm a software developer with a passion for creating beautiful and functional applications with over 5 years of experience.",
      "When I'm not coding, you will find me exploring new technologies, creating new open-source projects, or sharing my knowledge through mentoring."
    ],
    quote: "I believe in the power of technology to solve real-world problems and improve people's lives.",
    stats: [
      { icon: "🌎", label: "Johannesburg" },
      { icon: "💻", label: "25+ Projects Completed" },
      { icon: "🤝", label: "10+ Happy Clients" },
      { icon: "⭐", label: "5+ Years Experience" }
    ],
  },
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/mafu-qhama-mbangeni/" },
    { name: "GitHub", url: "https://github.com/MafuMQ" }
  ],
  projects: [
    {
      id: "ts-galaxy-fc",
      title: "TS Galaxy FC",
      description: "An immersive digital experience for TS Galaxy FC that brings fans closer to the game. Features real-time match updates, interactive league standings, personalized news alerts, a dedicated membership portal, and a seamless e-commerce store for official merchandise.",
      tags: "React / Firebase / GCP / Express.js / Medusa.js",
      year: "2026",
      href: "#",
      liveUrl: "https://tsgalaxyfc.com/",
      poster: "/projects/p_tsgfc.jpg",
      logo: "",
      gradient: "linear-gradient(to right bottom, oklch(0.5 0.2 15) 0%, oklch(0.3 0.2 20) 50%, oklch(0.1 0.1 25) 100%)",
    },
    {
      id: "contractor-intelligence",
      title: "Contractor Intelligence",
      description: "An AI-powered tender management platform that automates the entire bidding lifecycle. It analyzes complex tender requirements, evaluates compliance and win probability, and streamlines BOQ generation, pricing, and proposal creation.",
      tags: "AI / Node.js / Python / Firebase / GCP",
      year: "2026",
      href: "#",
      liveUrl: "https://contractor-intelligence.vercel.app/",
      poster: "/projects/p_ci.jpg",
      logo: "",
      gradient: "linear-gradient(to right bottom, oklch(0.5 0.15 160) 0%, oklch(0.35 0.12 165) 50%, oklch(0.2 0.08 170) 100%)",
    },
    {
      id: "instagoods",
      title: "InstaGoods",
      description: "A fully functional e-commerce platform with cart and checkout capabilities.",
      tags: "React / Supabase",
      year: "2025",
      href: "#",
      liveUrl: "https://insta-goods.vercel.app/",
      sourceUrl: "https://github.com/MafuMQ/insta-goods",
      poster: "/projects/p_instaGoods.jpg",
      logo: "", 
      gradient: "linear-gradient(to right bottom, oklch(0.75 0.18 75) 0%, oklch(0.60 0.15 70) 50%, oklch(0.45 0.1 65) 100%)",
    },
    {
      id: "cyber-quest",
      title: "Cyber Quest",
      description: "A team project about educating children about basic cyber security, and how to stay safe online.",
      tags: "React / Firebase",
      year: "2025",
      href: "#",
      liveUrl: "https://gk-ah-cwengz-stars.vercel.app/",
      sourceUrl: "https://github.com/MafuMQ/cyber-quest",
      poster: "/projects/p_cyberQuest.jpg",
      logo: "",
      gradient: "linear-gradient(to right bottom, oklch(0.65 0.25 340) 0%, oklch(0.5 0.2 345) 50%, oklch(0.3 0.15 350) 100%)",
    },
  ],
  labs: [
    {
      name: "New Profit Optimization Platform",
      desc: "A platform for businesses to optimize for profitability, using linear programming to discover the best combination of products to sell to maximize profit, given a set of constraints.",
      href: "https://ipangela-finance.vercel.app/",
      tags: "Flask / AI / Linear Programming",
      image: "/projects/p_ipangela.jpg"
    },
    {
      name: "Facial Recognition",
      desc: "A web application that uses facial recognition technology to compare 2 images and determine if they are of the same person, leveraging advanced machine learning algorithms.",
      href: "https://d21v4clbz3po4x.cloudfront.net/",
      tags: "OpenCV / Python / AI",
      image: "/projects/p_facial_recognition.jpg"
    },
    {
      name: "Break-Even Calculators Suite",
      desc: "A collection of calculators that determine and visualize the break-even point for various scenarios, helping homeowners and businesses make informed financial decisions.",
      href: "https://calculators-xi-seven.vercel.app/",
      tags: "Flask / Numpy",
      image: "/projects/p_calculators.jpg"
    },


    {
      name: "Label Creation & Visualizations",
      desc: "Created Logo and it's visualization as a label for various products.",
      href: "https://mafumbangeni.blogspot.com/2024/07/label-visualizations.html",
      tags: "Graphic Design",
      image: "/projects/p_label.jpg"
    },
    {
      name: "Apparel Visualizations",
      desc: "Visualizations based on logo for apparel products, showcasing the logo in various styles and contexts.",
      href: "https://mafumbangeni.blogspot.com/2024/07/apparel-visualizations-based-on-logo.html",
      tags: "Graphic Design",
      image: "/projects/p_apparel.png"
    },
    {
      name: "Graphical Art",
      desc: "A collection of graphical art pieces created using various design tools, showcasing creativity and design skills.",
      href: "https://yonkerface.wixsite.com/main",
      tags: "Graphic Design",
      image: "/projects/p_art.jpg"
    }
  ],
  howIWork: [
    { 
      title: "Start with fully developing the problem statement", 
      desc: "I don't write code until I fully understand the problem. I take time to dissect the core requirements, constraints, and the underlying business value. Solving the right problem is half the battle won.",
      icon: Target
    },
    { 
      title: "Use proven tools and structures", 
      desc: "I rely on industry-standard patterns, robust architectures, and reliable technologies. While I love exploring the cutting edge, production applications need stability, maintainability, and predictable performance above all else.",
      icon: Layers
    },
    { 
      title: "Make a fast demonstrateable demo", 
      desc: "Getting a working prototype into the hands of stakeholders early is crucial. I focus on rapid iterations and building core functionalities first, so we can validate ideas through actual usage rather than theoretical discussions.",
      icon: Rocket
    },
    { 
      title: "Evaluate solution against the goals", 
      desc: "A project isn't complete just because it runs. I continually measure the outcome against the original objectives, gathering feedback and refining the solution to ensure it genuinely solves the problem it set out to address.",
      icon: Activity
    },
  ],
  timeline: {
    headerSub: "2019-Now",
    experiences: [
      { year: "2026—Present", company: "Mavuma Enterprise", role: "Lead Backend Architectural Developer", location: "Remote" },
      { year: "2025—Present", company: "NovaData", role: "Co-Founder; Software Developer; Data Engineer", location: "Johannesburg" },
      { year: "2019—2025", company: "Freelance", role: "Software Developer; Graphic Designer", location: "Johannesburg" },
    ]
  },
  elsewhere: [
    { type: "Mentorship", org: "WeThinkCode_", desc: "Technical Mentorship for 2025 cohort" },
  ],
  testimonials: [
    { initial: "SB", name: "Sibusiso Buthelezi", role: "Software Developer, Mavuma Enterprise", quote: "ergerg" },
    { initial: "SM", name: "Sizo Mntambo", role: "Project Manager/Co-founder, NovaData Co.", quote: "vrewerbs" },
    { initial: "SS", name: "Siya Sukazi", role: "Brand Strategist, TS Galaxy FC", quote: "wgwrbwr" },
  ],
  offClock: [
    { label: "Johannesburg", value: "South Africa", icon: MapPin },
    { label: "25+ Projects", value: "Completed successfully", icon: Coffee },
    { label: "10+ Clients", value: "Happy & satisfied", icon: Users },
    { label: "5+ Years", value: "Professional experience", icon: Briefcase },
    { label: "Mentoring", value: "Sharing knowledge", icon: Globe },
    { label: "Open Source", value: "Active contributor", icon: Zap },
  ],
};
