import type { Project, ExperienceItem, SkillCategory, Achievement, EducationInfo } from '../types';
import swaadPreview from '../assets/projects/swaad-preview.png';
import cimsPreview from '../assets/projects/cims-preview.png';

export const PERSONAL_INFO = {
  name: "Sweety Alley",
  title: "Software Engineer | Full Stack Developer",
  shortTitle: "Software Engineer",
  status: "Open to opportunities",
  location: "Bardhaman, West Bengal, India",
  email: "sweetyalley4@gmail.com",
  github: "https://github.com/sweetyalley2",
  linkedin: "https://www.linkedin.com/in/sweety-alley-573257298/",
  heroHeadline: "Building practical, scalable and user-focused web applications with modern frontend, backend and cloud technologies.",
  heroWorkWith: "Frontend • Backend • APIs • Databases • Enterprise Applications",
  heroStackBadges: ["React.js", "TypeScript", "Node.js", "MongoDB", "REST APIs", "Salesforce"],
  aboutBio: "I’m a Software Engineer with hands-on experience across frontend and backend development. I enjoy turning requirements into practical, responsive applications and working across the stack—from React and TypeScript interfaces to Node.js APIs, databases and application workflows.",
  aboutPersonalNote: "Currently building, learning and figuring things out one project at a time.",
  experienceTimeline: "2025 – Present",
  experienceAreas: [
    "Frontend Development",
    "Backend APIs",
    "Database Integration",
    "Authentication",
    "CRUD Operations",
    "API Integration",
    "Debugging & Troubleshooting",
    "Deployment & CI/CD",
    "Git/GitHub Workflows",
    "Salesforce Development"
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    description: "Core programming and query languages",
    skills: [
      { name: "JavaScript", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "Java" },
      { name: "SQL" }
    ]
  },
  {
    category: "Frontend",
    description: "Component architecture and responsive interfaces",
    skills: [
      { name: "React.js", highlight: true },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Responsive Web Design", highlight: true },
      { name: "State Management" }
    ]
  },
  {
    category: "Backend",
    description: "Server-side logic and web services",
    skills: [
      { name: "Node.js", highlight: true },
      { name: "Express.js" },
      { name: "REST APIs", highlight: true },
      { name: "API Integration" }
    ]
  },
  {
    category: "Databases",
    description: "Data modeling, relational and document stores",
    skills: [
      { name: "MongoDB", highlight: true },
      { name: "SQL" },
      { name: "DBMS" }
    ]
  },
  {
    category: "Software Engineering",
    description: "Core engineering practices, validation and logic",
    skills: [
      { name: "Authentication" },
      { name: "CRUD Operations", highlight: true },
      { name: "Data Validation" },
      { name: "Business Logic" },
      { name: "Debugging" },
      { name: "Error Handling" },
      { name: "Application Workflows" },
      { name: "API Integration" }
    ]
  },
  {
    category: "Tools & Development",
    description: "Development tools, deployment and version control",
    skills: [
      { name: "Git", highlight: true },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "Jira" },
      { name: "Vercel", highlight: true }
    ]
  },
  {
    category: "Enterprise / CRM",
    description: "Enterprise application customization and platform logic",
    skills: [
      { name: "Salesforce", highlight: true },
      { name: "Apex", highlight: true },
      { name: "SOQL" },
      { name: "Lightning Components" },
      { name: "Flows" },
      { name: "Validation Rules" }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "jadequest",
    role: "Full Stack Developer",
    company: "JadeQuest Consulting Pvt. Ltd.",
    period: "March 2026 – Present",
    type: "Current",
    accentColor: "teal",
    technologies: ["React.js", "TypeScript", "Node.js", "MongoDB", "REST APIs", "Git", "Agile"],
    responsibilities: [
      "Developed and maintained full-stack web applications using React.js, TypeScript, Node.js, MongoDB and Git.",
      "Built responsive frontend interfaces and integrated REST APIs with backend services.",
      "Implemented application workflows, data validation, CRUD operations and business logic.",
      "Debugged frontend and backend issues and collaborated with team members in an Agile environment.",
      "Used Git and GitHub for version control, collaboration and deployment workflows."
    ]
  },
  {
    id: "capgemini",
    role: "Software Engineer – Salesforce Developer",
    company: "Capgemini",
    period: "Dec 2025 – Mar 2026",
    type: "Full-time",
    accentColor: "teal",
    technologies: ["Salesforce", "Apex", "SOQL", "Lightning Components", "Flows", "Validation Rules"],
    responsibilities: [
      "Developed and customized enterprise applications using Apex, SOQL, Lightning Components, Flows and Validation Rules.",
      "Implemented business workflows and automation using Salesforce platform features.",
      "Performed debugging, data validation and application troubleshooting.",
      "Collaborated with team members to understand requirements and deliver application enhancements."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "monsoon-90s-cafe",
    title: "Monsoon 90s Café",
    category: "Full Stack Music Web Application",
    technologies: ["React.js", "TypeScript", "Vite", "JavaScript", "Node.js", "Vercel", "Git"],
    description: "A responsive music web application inspired by Kolkata's monsoon atmosphere and 90s Bollywood music culture.",
    features: [
      "Interactive React frontend with responsive layouts",
      "Dynamic music browsing and seamless video playback",
      "Custom playlist curation and media state management",
      "Interactive UI experiences with sound wave visualizations",
      "Application logic built with JavaScript and TypeScript",
      "Performance optimization and animated background optimization",
      "Version controlled with Git/GitHub and deployed on Vercel"
    ],
    githubUrl: "https://github.com/sweetyalley2/Musicapp",
    liveUrl: "https://monsoon-90s-cafe.vercel.app",
    visualType: "monsoon",
    accentColor: "teal"
  },
  {
    id: "smartkhana",
    title: "SmartKhana",
    category: "Smart Food Management System",
    technologies: ["Salesforce", "Apex", "SOQL", "Flows", "Validation Rules", "Lightning Platform"],
    description: "A Salesforce-based food management system designed for inventory, requests, allocation, distribution and delivery tracking.",
    features: [
      "Real-time inventory management and quantity threshold tracking",
      "Structured request lifecycle and automated review triggers",
      "Dynamic allocation workflows matching supply with community demand",
      "End-to-end distribution and delivery route tracking",
      "Salesforce Flows automation paired with custom Apex logic",
      "SOQL query optimization for high-throughput records",
      "Strict data validation rules preventing discrepancy and wastage"
    ],
    visualType: "smartkhana",
    accentColor: "teal"
  },
  {
    id: "swaad-cloud-kitchen",
    title: "Swaad – Cloud Kitchen",
    category: "Full Stack / Food Ordering Web Application",
    technologies: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "Vercel"],
    description: "A responsive cloud kitchen website showcasing food menus, food categories, pricing, and an easy-to-use food ordering experience.",
    features: [
      "84-item menu organized across 14 food categories with instant category pill filtering",
      "Interactive Honest Prices food carousel and slide-over shopping cart drawer",
      "Live order subtotal, free-delivery progress bar, and GPS address detection",
      "Distance-based delivery rate breakdown and nutrition/calorie guide sections",
      "Responsive desktop and mobile layout deployed on Vercel"
    ],
    liveUrl: "https://poster-umber.vercel.app/",
    liveLabel: "View Live Application",
    imageSrc: swaadPreview,
    imageAlt: "Swaad – Cloud Kitchen website preview",
    accentColor: "teal"
  },
  {
    id: "cims-college-website",
    title: "CIMS – College Website",
    category: "Educational Institution Website",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "EmailJS", "Vercel"],
    description: "A responsive college website featuring academic courses, online admission enquiries, campus information, placement records, training videos, galleries, and contact forms.",
    features: [
      "Multi-page Next.js App Router portal covering 4 academic programs and CIMS Group",
      "Online admission application, exam form, fee payment portal, and EmailJS enquiry workflows",
      "Placement showcase with course filters and student placement records",
      "Campus photo gallery with pagination, training videos, and downloadable brochure",
      "Responsive navigation dropdowns and mobile-friendly layouts across all routes"
    ],
    liveUrl: "https://cims-website-two.vercel.app/",
    liveLabel: "View Live Application",
    imageSrc: cimsPreview,
    imageAlt: "CIMS – College Website preview",
    accentColor: "teal"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Club Coordinator",
    role: "Event Leadership & Operations",
    description: "Organized college events with participation from 200+ students, coordinating logistics and team schedules.",
    metric: "200+ Students",
    icon: "Users"
  },
  {
    title: "College Basketball Captain",
    role: "Team Leadership & Strategy",
    description: "Led a 12-member varsity team to the Inter-College Championship finals.",
    metric: "12-Member Team Finalist",
    icon: "Trophy"
  }
];

export const EDUCATION_DATA: EducationInfo = {
  institution: "Heritage Institute of Technology, Kolkata",
  degree: "B.Tech in Instrumentation and Electronics Engineering",
  period: "2021 – 2025",
  location: "Kolkata, West Bengal, India",
  score: "DGPA: 7.33",
  highlights: [
    "Core studies in System Architecture, Microcontrollers, Signal Processing, and Control Systems",
    "Developed software logic and problem-solving fundamentals for scalable computing",
    "Active participation in technical events and sports leadership"
  ]
};
