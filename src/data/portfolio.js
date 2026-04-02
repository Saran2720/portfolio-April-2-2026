// ╔══════════════════════════════════════════════════════════════╗
// ║           PORTFOLIO DATA — Edit everything here              ║
// ║   This is the ONLY file you need to touch for updates!       ║
// ╚══════════════════════════════════════════════════════════════╝

import {
  IconBrandGithub,
  IconBrandLeetcode,
  IconBrandLinkedin,
} from "@tabler/icons-react";
 
export const DATA = {
  // ─── IDENTITY ────────────────────────────────────────────────
  name: "Saran Raj",
  logo: "SR", // Navbar brand text
  greeting: "Hello 👋",
  tagline: "I'm Saran Raj",
  bio: "I'm a passionate full-stack developer who loves building clean, user-friendly web applications. I enjoy turning complex problems into elegant, scalable solutions.",
  resumeUrl: "https://drive.google.com/file/d/1Zgs6vrb_sXtC_cDadPXjOpVfvWngTEc5/view?usp=sharing", // Replace with your resume PDF URL

  // ─── ABOUT PAGE ──────────────────────────────────────────────
  about: {
    paragraphs: [
      "I’m a software developer who enjoys building modern web applications and turning ideas into real, working products. I focus on writing clean, efficient code and creating simple, user-friendly solutions.",
      "I’m always improving my problem-solving skills, learning new technologies, and trying to grow as a developer step by step. My goal is to build meaningful projects and continuously become better at what I do.",
    ],
    // Quick-info card on the right side of About page
    info: [
      { label: "Location", value: "Chennai, India" },
      { label: "Experience", value: "1+" },
      { label: "Availability", value: "Open to work" },
      { label: "Email", value: "sarantamil2720@gmail.com" },
    ],
  },

  // ─── PROJECTS ────────────────────────────────────────────────
  // To add a project: copy one object block and fill in the fields.
  // icon: any emoji, title, description, tags array, liveUrl, codeUrl
  projects: [
    {
      icon: "🤖",
      title: "Agentic PR Reviewer",
      description:
        "Built an AI-powered PR reviewer that analyzes large code changes and automatically posts contextual review comments using a scalable Node.js, Redis, and RAG-based architecture.",
      tags: ["Node.js", "Redis", "PostgreSQL", "GitHub API", "RAG"],
      liveUrl: "https://github.com/Saran2720/Agentic-pr-reviewer",
      codeUrl: "https://github.com/Saran2720/Agentic-pr-reviewer",
    },
    {
      icon: "🌐",
      title: "Connect With Developers – Full-Stack Platform",
      description:
        "Developing a full-stack platform where developers can connect, share posts, and interact through a Direct message and comments.",
      tags: ["Spring Boot", "PostgreSQL", "Redis", "React.js", "JWT", "AWS S3"],
      liveUrl: "https://github.com/Saran2720/SearchDev",
      codeUrl: "https://github.com/Saran2720/SearchDev",
    },
    {
      icon: "💳",
      title: "Subscription Tracker – Full-Stack Web Application",
      description:
        "Built a full-stack subscription tracking platform that helps users manage recurring subscriptions, track upcoming payments, and avoid unnecessary charges through a clean and user-friendly dashboard.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
      liveUrl: "https://subtracker-98u6.onrender.com/",
      codeUrl: "https://github.com/Saran2720/subscription-tracker",
    },
    {
      icon: "🎬",
      title: "StreamIt – Movie Streaming Platform",
      description:
        "Built a movie streaming platform that allows users to explore trending and popular movies in real time with a fast and responsive interface powered by the TMDB API.",
      tags: ["React.js", "Bootstrap", "Firebase", "TMDB API"],
      liveUrl: "https://streamitmovieapp.vercel.app/",
      codeUrl: "https://github.com/Saran2720/streamit",
    },
    {
      icon: "📅",
      title: "Daily Planner – Task Management App",
      description:
        "Built a task management app that helps users plan daily activities with a mobile-first responsive design and local storage support.",
      tags: ["React.js", "Bootstrap", "Local Storage API"],
      liveUrl: "https://daily-planner-saran.vercel.app/",
      codeUrl: "https://github.com/Saran2720/daily-planner",
    },
    {
      icon: "🌦️",
      title: "SkyForecast – Weather App",
      description:
        "Built a weather app that provides real-time weather updates for any location worldwide with a clean and responsive user interface.",
      tags: ["React.js", "OpenWeather API", "SASS", "Bootstrap"],
      liveUrl: "https://skyforecast-saran.vercel.app/",
      codeUrl: "https://github.com/Saran2720/SKYFORECAST",
    },
  ],

  // ─── SKILLS ──────────────────────────────────────────────────
  // To add a skill: just add a string to any items array.
  // To add a category: add a new { category: "...", items: [...] } object.
  skills: [
    {
      category: "Programming",
      items: ["Java", "JavaScript", "SQL"],
    },
    {
      category: "Backend Development",
      items: [
        "Node.js",
        "Express.js",
        "Spring Boot",
        "REST APIs",
        "JWT Authentication",
        "Cache-Aside Pattern",
      ],
    },
    {
      category: "Frontend Development",
      items: ["React.js", "HTML5", "CSS3", "Tailwind", "Component-Based UI"],
    },
    {
      category: "Databases & Caching",
      items: [
        "PostgreSQL",
        "MySQL",
        "Redis",
        "Schema Design",
        "Indexing",
        "Rate Limiting",
      ],
    },
    {
      category: "Cloud & Tools",
      items: ["AWS S3", "Render", "Vercel", "Git & GitHub", "Postman"],
    },
    {
      category: "AI & System Design",
      items: [
        "RAG",
        "LLM Integration",
        "OOP",
        "System Design",
        "Design Patterns",
        "Problem Solving",
        "Debugging",
      ],
    },
  ],

  // ─── CONTACT PAGE ────────────────────────────────────────────
  contact: {
    intro:
      "I'm always open to discussing new projects, creative ideas, or opportunities. Fill in the form or reach out via any of the links below.",
    links: [
      {
        icon: "✉️",
        label: "sarantamil2720@gmail.com",
        href: "mailto:sarantamil2720@gmail.com",
      },
      {
        icon: "💼",
        label: "linkedin",
        href: "https://www.linkedin.com/in/saranraj27",
      },
      { icon: "🐙", label: "github", href: "https://github.com/Saran2720" },
    ],
  },

  // ─── SOCIAL FOOTER ───────────────────────────────────────────

  socials: [
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/Saran_Raj_27/",
      icon: "leetcode",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/saranraj27",
      icon: "linkedin",
    },
    { label: "GitHub", href: "https://github.com/Saran2720", icon: "github" },
  ],
};
