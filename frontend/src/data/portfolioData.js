import cvPdf from '../assets/document/Jegatheesan Risikesan CV.pdf';

export const personalData = {
  name: "Risikesan",
  surname: "Jegatheesan",
  fullName: "Jegatheesan Risikesan",
  avatar: "/profile.png",
  role: "Intern - Software Engineering",
  subRole: "Full-Stack Developer (MERN Stack & Mobile Workflows)",
  status: "Actively seeking Software Engineering Internships",
  location: "Wellawatte, Sri Lanka",
  phone: "+94 77 2004 838",
  email: "jegatheesan.risikesan@gmail.com",
  github: "https://github.com/Risi2004",
  linkedin: "https://www.linkedin.com/in/jegatheesan-risikesan-mernstack-react-nodejs-expressjs-mongodb-html-css-tailwindcss/",
  resumeUrl: cvPdf,
  bio: "Software Engineering Student & Full-Stack Developer specializing in the MERN stack and mobile application workflows. Evidenced by commercial freelance project delivery, I excel at bridging the gap between design wireframes and scalable backend architectures. Seeking to leverage hands-on experience in RESTful API development, performance optimization, and responsive design within a fast-paced development team.",
  stats: [
    { label: "Current CGPA", value: "3.90/4.0", detail: "SLIIT Dean's List (All Semesters)" },
    { label: "Client & Team Projects", value: "3+ Commercial", detail: "Boltcrew, OpenATS, FoodLoop" },
    { label: "Academic Standing", value: "Year 3 Sem 1", detail: "SLIIT Software Engineering" },
    { label: "Leadership Roles", value: "2 Positions", detail: "Batch Rep & IEEE Web Dev" },
  ],
};

export const educationData = {
  degree: "B.Sc. (Hons) in Information Technology Specializing in Software Engineering",
  institution: "Sri Lanka Institute of Information Technology (SLIIT)",
  location: "Malabe, Sri Lanka",
  period: "February 2024 - Present",
  standing: "Year 3 Semester 1",
  gpa: "3.90 / 4.00",
  secondary: {
    institution: "St. Peter's College",
    location: "Colombo - 04, Sri Lanka",
    period: "January 2010 - January 2024",
    ol: "Ordinary Level (O/L) - Completed with 8A B grades",
    al: "Advanced Level (A/L) - Mathematics Stream - Completed with A 2B grades",
  },
  deanList: [
    { semester: "Year 1 Semester 1", gpa: "3.83" },
    { semester: "Year 1 Semester 2", gpa: "4.00" },
    { semester: "Year 2 Semester 1", gpa: "3.85" },
    { semester: "Year 2 Semester 2", gpa: "3.92" },
  ],
  honors: [
    "SLIIT Dean's List for Academic Excellence (Consecutive All Semesters)",
    "Year 1 Semester 2 Perfect 4.00 GPA",
  ],
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Software Engineering",
    "Database Management Systems",
    "Web Application Architectures",
    "Operating Systems & Architecture",
    "Software Architecture & Design",
  ],
};

export const skillsData = {
  categories: [
    { id: "all", label: "All Skills" },
    { id: "languages", label: "Languages" },
    { id: "frontend", label: "Frontend & Mobile" },
    { id: "backend", label: "Backend & Systems" },
    { id: "database", label: "Databases" },
    { id: "cloud", label: "Cloud & Tools" },
  ],
  items: [
    // Languages
    { name: "JavaScript", level: 95, category: "languages", icon: "FileCode", highlight: "Core ES6+" },
    { name: "Java", level: 88, category: "languages", icon: "Cpu", highlight: "OOP & DSA" },
    { name: "Python", level: 85, category: "languages", icon: "Terminal", highlight: "Scripting & AI" },
    { name: "HTML5 & CSS3", level: 95, category: "languages", icon: "Code", highlight: "Semantic & Responsive" },

    // Frontend & Mobile
    { name: "React.js / Next.js", level: 94, category: "frontend", icon: "Code", highlight: "Component Architecture" },
    { name: "React Native & Expo", level: 86, category: "frontend", icon: "Radio", highlight: "Mobile Apps" },
    { name: "Modern CSS & Tailwind", level: 92, category: "frontend", icon: "Palette", highlight: "Fluid Design" },
    { name: "Figma UI/UX Prototyping", level: 90, category: "frontend", icon: "Layers", highlight: "Design to Code" },

    // Backend
    { name: "Node.js & Express.js", level: 92, category: "backend", icon: "Server", highlight: "RESTful Microservices" },
    { name: "WebSockets (Socket.io)", level: 88, category: "backend", icon: "Radio", highlight: "Real-time State" },
    { name: "RAG & Groq API", level: 85, category: "backend", icon: "Zap", highlight: "Document Retrieval AI" },
    { name: "JWT & Security Auth", level: 90, category: "backend", icon: "CheckCircle", highlight: "RBAC 5-Tier Protection" },

    // Databases
    { name: "MongoDB", level: 90, category: "database", icon: "Database", highlight: "NoSQL Modeling" },
    { name: "PostgreSQL & Drizzle", level: 88, category: "database", icon: "Database", highlight: "Relational / ORM" },
    { name: "MS SQL Server", level: 82, category: "database", icon: "Database", highlight: "Enterprise SQL" },

    // Cloud & Tools
    { name: "Vercel & Render", level: 92, category: "cloud", icon: "Cloud", highlight: "Continuous Deployment" },
    { name: "Cloudflare R2 & AWS S3", level: 86, category: "cloud", icon: "Container", highlight: "Object Storage" },
    { name: "Git, GitHub & Versioning", level: 92, category: "cloud", icon: "GitBranch", highlight: "Monorepo / PRs" },
    { name: "VS Code & Antigravity IDE", level: 95, category: "cloud", icon: "Settings", highlight: "Modern Tooling" },
  ],
};

export const projectsData = [
  {
    id: "boltcrew",
    title: "Boltcrew Engineering (Client Project)",
    tagline: "Commercial production-grade web application tailored to engineering operations",
    featured: true,
    category: "Full-Stack / Commercial",
    date: "Dec 2025 - Jan 2026",
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
    tags: ["React.js", "Figma", "GoDaddy", "Modular UI", "DNS Integration"],
    metrics: [
      { label: "Status", value: "Production Deployed" },
      { label: "Type", value: "Client Commercial" },
      { label: "Architecture", value: "Modular React Components" },
    ],
    summary: "Designed and successfully deployed a production-grade web application tailored to the specific operational requirements of Boltcrew Engineering, transitioning seamlessly from wireframes to live production.",
    architecture: [
      "Engineered a responsive user interface with modular, reusable React.js components to ensure seamless rendering across web and mobile browsers.",
      "Conducted UI/UX wireframing and high-fidelity interactive prototyping in Figma directly aligned with client specifications.",
      "Configured secure cloud hosting environments and managed custom DNS and domain integration via GoDaddy for production deployment.",
    ],
    github: "https://github.com/Risi2004",
    demo: "https://github.com/Risi2004",
  },
  {
    id: "openats",
    title: "OpenATS (Academic Group Project)",
    tagline: "Intelligent Applicant Tracking System with RAG Architecture & Candidate Evaluation",
    featured: true,
    category: "Full-Stack / AI",
    date: "Jan 2026 - Apr 2026",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    tags: ["Next.js", "Express.js", "Node.js", "PostgreSQL", "Drizzle ORM", "RAG", "Groq API"],
    metrics: [
      { label: "AI Pipeline", value: "RAG + Groq" },
      { label: "Database", value: "PostgreSQL" },
      { label: "Monorepo", value: "Next.js + Express" },
    ],
    summary: "Architected an intelligent ATS that automates candidate scoring through Retrieval-Augmented Generation (RAG) and dynamic stage assessments.",
    architecture: [
      "Developed a reusable question engine using PostgreSQL and Drizzle ORM to let hiring teams link tests to specific pipeline stages.",
      "Designed the automated Retrieval-Augmented Generation (RAG) system, connecting the Groq API to score candidates using document context.",
      "Code-delivered critical user interface fixes inside the Next.js monorepo to improve dashboard rendering and user interaction.",
    ],
    github: "https://github.com/Risi2004",
    demo: "https://github.com/Risi2004",
  },
  {
    id: "foodloop",
    title: "FoodLoop - Real-Time Surplus Food Distribution",
    tagline: "Event-driven multi-role platform with WebSockets, Leaflet GPS & AI pricing",
    featured: true,
    category: "Full-Stack / Realtime",
    date: "Apr 2026 - Jun 2026",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudflare R2", "WebSockets", "Leaflet", "Gemini API"],
    metrics: [
      { label: "Platform Roles", value: "Suppliers, Drivers, NGOs" },
      { label: "Storage", value: "Cloudflare R2" },
      { label: "Realtime", value: "Socket.io GPS & State" },
    ],
    summary: "Engineered a high-performance event-driven ecosystem connecting food suppliers, delivery drivers, and NGOs with real-time location tracking and AI pricing analysis.",
    architecture: [
      "Engineered a high-performance, event-driven ecosystem utilizing a WebSocket framework to propagate instant state updates across a multi-role dashboard workflow.",
      "Architected a robust user authentication layer using JSON Web Tokens (JWT) to enforce detailed access control and dashboard route protection across 5 distinct platform system tiers.",
      "Implemented automated backend microservices featuring AI-assisted pricing analysis with Gemini API alongside real-time location tracking using Leaflet Maps.",
      "Integrated Cloudflare R2 object storage for fast and secure distributed asset uploads.",
    ],
    github: "https://github.com/Risi2004",
    demo: "https://github.com/Risi2004",
  },
];

export const certificationsData = [
  { name: "Full Stack Development 3 Months Course", issuer: "Error Makes Clever" },
  { name: "DevOps Boot Camp 4 Months Course", issuer: "Error Makes Clever" },
  { name: "UI/UX Boot Camp 4 Months Course", issuer: "Error Makes Clever" },
];

export const experienceData = [
  {
    period: "August 2025 - Present",
    role: "Web Developer",
    company: "IEEE Computer Society of SLIIT",
    location: "Malabe, Sri Lanka",
    type: "Volunteering",
    description: [
      "Contributing to the Web Development Team of IEEE SLIIT Computer Society by building and maintaining digital platforms to support events and student initiatives.",
      "Collaborating on responsive web interfaces, modern tech stacks, and team code reviews.",
    ],
    skills: ["React.js", "Web Development", "Teamwork", "Git/GitHub"],
  },
  {
    period: "July 2024 - December 2025",
    role: "Batch Representative",
    company: "Sri Lanka Institute of Information Technology (SLIIT)",
    location: "Malabe, Sri Lanka",
    type: "Leadership",
    description: [
      "Acted as the primary liaison between faculty lecturers and the student body to streamline academic scheduling and manage curriculum communications.",
      "Advocated for student needs, facilitated academic workshops, and resolved coursework inquiries.",
    ],
    skills: ["Leadership", "Communication", "Academic Liaison", "Coordination"],
  },
];

export const referencesData = [
  {
    name: "Eng. J. Joachimthasan",
    title: "Senior Design & Construction Engineer, Program Management",
    org: "Infotechs IDEAS Pvt Ltd / Mahaweli Water Security Investment Program",
    phone: "+94 71 614 4030",
    email: "j.joachim@yahoo.com",
  },
  {
    name: "H. A. Sasini Hathurusinghe",
    title: "Assistant Lecturer",
    org: "Sri Lanka Institute of Information Technology (SLIIT)",
    phone: "+94 71 544 9154",
    email: "sasini.h@sliit.lk",
  },
];
