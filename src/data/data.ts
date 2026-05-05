
const SKILLS = {
  Frontend: ["React.js", "JavaScript", "TypeScript", "Redux Toolkit", "React Query", "Axios", "Material UI", "HTML/CSS", "JSX"],
  Backend: ["Java", "Spring Boot", "Spring MVC", "Spring JPA", "REST APIs", "JWT/OAuth", "MySQL", "OOP"],
  "Tools & DevOps": ["Git/GitHub", "Docker", "AWS (EC2/S3)", "Postman", "JIRA/Azure", "NPM", "Linux", "Swagger"],
};

const STATS = [
  { value: "3+", label: "Years Experience", color: "from-violet-500 to-indigo-500" },
  { value: "30–40%", label: "Load Time Improved", color: "from-cyan-500 to-teal-500" },
  { value: "60%", label: "API Calls Reduced", color: "from-pink-500 to-rose-500" },
  { value: "40%", label: "Vulnerabilities Reduced", color: "from-amber-500 to-orange-500" },
];
const PROJECTS = [
  {
    name: "Vehicle Service Management System",
    desc: "Full-stack web application built with React, Spring Boot, and MySQL for managing vehicle services and bookings. Features dynamic forms with validation, REST API integration, and performance optimizations like lazy loading and debouncing.",
    tech: ["React.js", "Spring Boot", "MySQL", "Formik", "Yup", "Axios","TypeScript","Redux/Toolkit","Auth"],
    accent: "from-emerald-600 to-teal-600",
    border: "hover:border-emerald-500/50",
    glow: "hover:shadow-emerald-500/20",
    tag: "Full Stack",
    tagColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    link: "https://github.com/Developershaha/vehicleserviceandmaintenancecentre_frontend",
  }, {
    name: "Quick Painting Service",
    desc: "Frontend web application for booking painting services with a clean and responsive UI. Includes service selection, form handling, and user-friendly design for quick service requests.",
    tech: ["React.js", "JavaScript", "CSS", "Formik"],
    accent: "from-yellow-500 to-orange-500",
    border: "hover:border-yellow-500/50",
    glow: "hover:shadow-yellow-500/20",
    tag: "Frontend",
    tagColor: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    link: "https://github.com/Developershaha/EasyQuick-Painting-Services",
  },
  {
    name: "StreamTube",
    desc: "YouTube-inspired web app featuring live chat, debounced search, Google API integration, and Redux-based caching for optimized performance.",
    tech: ["React.js", "Redux", "Google API", "Debouncing"],
    accent: "from-violet-600 to-indigo-600",
    border: "hover:border-violet-500/50",
    glow: "hover:shadow-violet-500/20",
    tag: "Frontend",
    tagColor: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    link: "https://github.com/Developershaha",
  },
  {
    name: "MovieWatchlist",
    desc: "Firebase + TMDB-based movie app with full authentication and watchlist management features. Browse, search, and save favourite movies.",
    tech: ["React.js", "Firebase", "TMDB API", "Auth"],
    accent: "from-pink-600 to-rose-600",
    border: "hover:border-pink-500/50",
    glow: "hover:shadow-pink-500/20",
    tag: "Full Stack",
    tagColor: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    link: "https://github.com/Developershaha",
  },
];

const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

const EXPERIENCE_BULLETS = [
  "Improved application load time by 30–40% using lazy loading, dynamic imports, and code splitting.",
  "Managed global state using Redux Toolkit and Thunk for smooth asynchronous data flow.",
  "Designed and refactored scalable UI modules using Material UI, reusable components, and custom hooks.",
  "Integrated REST APIs using Axios with centralized error and loading state management.",
  "Reduced duplicate API calls by 60% through debouncing, request caching, and memoization.",
  "Enhanced rendering performance using React.memo, useMemo, and useCallback.",
  "Strengthened frontend security by implementing custom HTTP security headers, reducing vulnerabilities by 40%.",
  "Designed RESTful backend services using Java and Spring Boot with CRUD, validation, exception handling, and logging.",
  "Implemented JWT- and OAuth-based authentication and authorization for secure API communication.",
  "Wrote unit and integration tests to ensure backend reliability.",
  "Owned features end-to-end from UI to backend API and database integration.",
];

const SKILL_COLORS = [
  "hover:bg-violet-500/10 hover:border-violet-400/40 hover:text-violet-300",
  "hover:bg-cyan-500/10 hover:border-cyan-400/40 hover:text-cyan-300",
  "hover:bg-pink-500/10 hover:border-pink-400/40 hover:text-pink-300",
  "hover:bg-amber-500/10 hover:border-amber-400/40 hover:text-amber-300",
  "hover:bg-teal-500/10 hover:border-teal-400/40 hover:text-teal-300",
  "hover:bg-indigo-500/10 hover:border-indigo-400/40 hover:text-indigo-300",
];

export {
  SKILLS,
  STATS,
  PROJECTS,
  NAV_LINKS,
  EXPERIENCE_BULLETS,
  SKILL_COLORS,
};