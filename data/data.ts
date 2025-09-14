import { desc, section } from "framer-motion/client";
import { Github, Linkedin, Mail, MessageSquare, Twitter } from "lucide-react";

export const Title = "Brook A.";

export const HeroSectionData = {
  pTag: "Hi, My name is",
  hTag: "I’m Brook Worku Alemu .",
  hTag2: "I make websites that go brr.",
  pTag2:
    "I am a software engineer with a passion for building web applications. I have experience in JavaScript/TypeScript, React, Next.js and Node.js.I am currently working at a startup where I am responsible for building and maintaining the company's web applications. I am also involved in the design and development of new features.In my free time, I enjoy learning new technologies and working on personal projects. I am also an avid reader and enjoy spending time with my family and friends. In my free time, I enjoy learning new technologies and working on personal projects. I am also an avid reader and enjoy spending time with my family and friendsI’m a software engineer experienced in building and scaling web applications across startups and community platforms, with a track record of reducing load times, improving SEO, and resolving high-priority bugs. I’ve owned deployments, set up monitoring pipelines on Google Cloud, and led CI/CD adoption. My work spans frontend and backend — from designing state management in React and Next.js to integrating payment services and subscription systems in Node.js and .NET Core — and I’ve mentored junior developers through reviews and walkthroughs. I enjoy tackling complex problems, collaborating across teams, and delivering features that serve thousands of users, while continuously learning, experimenting, and refining my craft.",
  heroImage: "/images/hero.png",
  button: "Get In Touch",
};

export const ProjectSectionData = {
  sectionId: "03.",
  hTag: "My Projects",
};

export const AboutSectionData = {
  sectionId: "02.",
  hTag: "Hi there!",
  h1Tag: "I’m Brook, your go-to software engineer.",
  pTag2:
    "I’m a software engineer with experience building and scaling web applications, from optimizing performance and SEO to developing backend systems in Node.js and .NET Core. I’ve led deployments, set up CI/CD and monitoring pipelines on GCP, and contributed features serving thousands of users, driving projects from design to release.",
  animatedImg: "/animatedcoder2.png",
};
// Updated TechStacks with more detailed information
export const TechStacks = {
  frontEnd: ["TypeScript", "React", "Next.js", "VueJs", "NuxtJs"],
  BackEnd: ["Node.js", "Express.js", ".NET", "C#", "Go"],
  Mobile: ["React Native"],
};

export const FeaturedSkillTitle = [
  {
    id: 1,
    name: "FrontEnd",
    description:
      "Vibrant storefront of a magical shop, where every button sparkles and every image tells a story.",
  },
  {
    id: 2,
    name: "BackEnd",
    description:
      "Hidden engine of a powerful train, ensuring everything runs smoothly behind the scenes.",
  },
  {
    id: 3,
    name: "Mobile",
    description:
      "The art of creating enchanting apps that fit snugly in your pocket, ready to take you on adventures wherever you go.",
  },
];

// Updated Skills array with more detailed information
export const Skills = [
  {
    id: 1,
    name: "TypeScript",
    icon: "/images/skills/javascript.svg",
    proficiency: 90,
    description:
      "Building interactive and dynamic web applications with modern JavaScript.",
    category: "frontEnd",
  },
  {
    id: 2,
    name: "React",
    icon: "/images/skills/reactjs.svg",
    proficiency: 88,
    description:
      "Creating reusable components and managing application state efficiently.",
    category: "frontEnd",
  },
  {
    id: 3,
    name: "Node.js",
    icon: "/images/skills/nodejs.svg",
    proficiency: 90,
    description:
      "Developing server-side applications with JavaScript runtime environment.",
    category: "BackEnd",
  },
  {
    id: 4,
    name: "Next.js",
    icon: "/images/skills/nextjs.svg",
    proficiency: 100,
    description:
      "Building server-rendered React applications with optimized performance.",
    category: "frontEnd",
  },
  {
    id: 5,
    name: "Tailwind CSS",
    icon: "/images/skills/tailwindcss.svg",
    proficiency: 95,
    description:
      "Crafting responsive and utility-first designs with minimal CSS.",
    category: "frontEnd",
  },
  {
    id: 6,
    name: "JavaScript",
    icon: "/images/skills/typescript.svg",
    proficiency: 87,
    description:
      "Writing type-safe code to reduce bugs and improve developer experience.",
    category: "frontEnd",
  },
  {
    id: 7,
    name: "Express.js",
    icon: "/images/skills/expressjs.svg",
    proficiency: 89,
    description: "Creating robust APIs and web servers with Node.js framework.",
    category: "BackEnd",
  },
  {
    id: 8,
    name: ".NET",
    icon: "/images/skills/dotnet.svg",
    proficiency: 86,
    description:
      "Building enterprise-grade applications with Microsoft's framework.",
    category: "BackEnd",
  },
  {
    id: 9,
    name: "C#",
    icon: "/images/skills/csharp.svg",
    proficiency: 82,
    description:
      "Developing type-safe applications with object-oriented programming.",
    category: "BackEnd",
  },
  {
    id: 10,
    name: "NestJs",
    icon: "/images/skills/nestjs.svg",
    proficiency: 72,
    description:
      "Creating scalable server-side applications with progressive Node.js framework.",
    category: "BackEnd",
  },
  {
    id: 11,
    name: "Django",
    icon: "/images/skills/django.svg",
    proficiency: 68,
    description:
      "Building web applications with Python's high-level framework.",
    category: "BackEnd",
  },
  {
    id: 12,
    name: "Go",
    icon: "/images/skills/go.svg",
    proficiency: 65,
    description: "Developing efficient and concurrent server applications.",
    category: "BackEnd",
  },
  {
    id: 13,
    name: "React Native",
    icon: "/images/skills/react-native.svg",
    proficiency: 70,
    description: "Building cross-platform mobile applications with React.",
    category: "Mobile",
  },
  {
    id: 14,
    name: "VueJs",
    icon: "/images/skills/vuejs.svg",
    proficiency: 75,
    description: "Creating progressive web interfaces with the Vue ecosystem.",
    category: "frontEnd",
  },
  {
    id: 15,
    name: "NuxtJs",
    icon: "/images/skills/nuxtjs.svg",
    proficiency: 70,
    description:
      "Building server-rendered Vue applications with enhanced features.",
    category: "frontEnd",
  },
  {
    id: 16,
    name: "Java",
    icon: "/images/skills/java.svg",
    proficiency: 70,
    description:
      "Developing platform-independent applications with Java's robust ecosystem.",
    category: "BackEnd",
  },
];

// Skill section content
export const SkillSectionContent = {
  sectionId: "01.",
  title: "Skills & Expertise",
  subtitle:
    "My technical toolkit and areas of expertise that I've developed throughout my journey",
  categories: [
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "mobile", label: "Mobile" },
  ],
  featuredSkillsTitle: "Core Competencies",
};

export const ExperienceSection = {
  sectionId: "02.",
  hTag: "Where I've Worked",
};

export const ExperienceData = [
  {
    id: 1,
    title: "Software Engineer",
    company: "A2SV",
    date: "Mar 2024 - Present",
    bulletPoints: [
      "Contributed to multiple projects utilizing diverse tech stacks, serving as both a front-end and back-end developer to deliver comprehensive solutions.",
      "Developed and maintained high-performance web applications using ASP.NET and Node.js, leading to significant improvements in user satisfaction as evidenced by customer feedback.",
      "Engineered a robust RESTful API to facilitate secure, real-time data exchanges, while implementing SQL Server management practices to proactively identify and mitigate potential system errors.",
      "Led the design and migration of an optimized database management system, employing Clean Architecture and Dependency Injection principles to enhance code maintainability and scalability.",
      "Enhanced database query efficiency through advanced optimization techniques, resulting in reduced response times and improved overall system performance.",
      "Streamlined data flow between front-end applications and back-end systems, achieving exceptional uptime for user transactions on the platform.",
    ],
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Ethiopian Space Science Society",
    date: "Nov 2023 - July 2024",
    bulletPoints: [
      "Developed an innovative learning platform that provides accessible space science education to a diverse audience.",
      "Created intuitive user interfaces with React, significantly enhancing user engagement based on feedback.",
      "Leveraged Redux Toolkit to streamline state management, improving application performance.",
      "Optimized MongoDB database operations, enhancing data retrieval efficiency.",
      "Architected and deployed a secure user authentication and authorization system using OAuth 2.0, safeguarding access for users.",
    ],
  },
  {
    id: 3,
    title: "Software Engineer",
    company: "Eskalate",
    date: "March 2023 - June 2023",
    bulletPoints: [
      "Collaborated with engineers, scientists, and product teams to develop and refine innovative solutions.",
      "Designed and optimized machine learning models, focusing on enhancing their accuracy, efficiency, and scalability.",
      "Contributed to cross-functional partnerships that advanced project goals effectively.",
    ],
  }
];

export const menuItems = [
  // { name: "About", href: "about" },
  { name: "Skills", href: "skills" },
  { name: "Experience", href: "experience" },
  { name: "Projects", href: "projects" },
  { name: "Contact", href: "contact" },
];

export const projects = [
  {
    name: "Masar",
    tag: "featured project",
    description: [
      "Masar is a platform built for HR consultancy and recruitment solutions.",
      "It delivers specialized services in recruitment, consultancy, and human capital development to meet the evolving needs of organizations across Qatar and the GCC.",
      "Offers end-to-end HR solutions, including Recruitment & Talent Acquisition, Performance Management Systems, and Training & Development.",
    ],
    imageurl: "/images/masar.png",
    technologies: ["Go", "Next.js", "Flutter", "MongoDb", "OAuth 3.0"],
    github: "",
    url: "https://masar.qa/",
  },

  {
    name: "Akil",
    tag: "featured project",
    description: [
      "Akil is a platform that connects talent with opportunities and enables organizations to manage talent effectively.",
      "It features a sleek interface that lists opportunities with search and filter options and allows users to browse organizations from the talent side.",
      "For organizations, it offers tools to manage talent and applicants, including AI-reviewed resumes.",
    ],
    imageurl: "/images/akil.png",
    technologies: ["Go", "Next.js", "Flutter", "MongoDb"],
    github: "",
    url: "https://akilconnect.org/en",
  },

  {
    name: "Rideshare",
    tag: "featured project",
    description: [
      "Rideshare is an innovative web and mobile application that connects users to find and book rides with others.",
      "It provides a seamless interface for searching rides by location, date, and time.",
      "Users can create accounts to save their favorite rides and drivers, making transportation easier and more efficient.",
    ],
    imageurl: "/images/rideshare.png",
    technologies: ["ASP.NET", "Flutter", "Nuxt.js", "MongoDB"],
    github: "",
    url: "https://rideshare.a2sv.org/home",
  },

  {
    name: "ESSS Learning",
    tag: "featured project",
    description: [
      "The ESSS Learning Platform is an innovative educational tool designed for Ethiopian students to learn about space science.",
      "It provides an intuitive user interface and efficient state management.",
      "The platform integrates secure user authentication, enhancing engagement and learning experiences in space science.",
    ],
    imageurl: "/images/esss.png",
    technologies: [
      "Next.js",
      "Node.js",
      "Redux Toolkit",
      "PostgreSQL",
      "OAuth 3.0",
    ],
    github: "https://github.com/esssweb/esss-learning-platform",
    url: "https://deployment-esss.vercel.app/",
  },

  {
    name: "A2SV Community Portal",
    tag: "fun project",
    description: [
      "A recruitment and management platform for potential candidates of the A2SV educational program.",
      "Includes an dashboard to track candidate progress, host contests, assess performance, and publish learning materials and challenges.",
      "Enables candidates to sign up, apply, participate in contests, and track their progress easily.",
    ],
    github: "https://github.com/Endalebob/community-portal",
    imageurl: "/images/a2sv-community-portal.png",
    technologies: ["Next.js", ".NET Core", "Redux", "MongoDB"],
    url: "https://t-web-project.vercel.app/",
  },
];

// Contact methods data
export const contactMethods = [
  {
    id: "email",
    title: "Email",
    value: "brookalemu83@gmail.com",
    icon: Mail,
    action: {
      text: "Send an email",
      url: "mailto:brookalemu83@gmail.com",
    },
  },
  {
    id: "social",
    title: "Social Media",
    value: "Find me on social platforms",
    icon: MessageSquare,
    socialLinks: [
      {
        name: "GitHub",
        url: "https://github.com/BrookW-83",
        icon: Github,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/brookworku83/",
        icon: Linkedin,
      },
      {
        name: "Twitter",
        url: "https://x.com/JohnWic55022307",
        icon: Twitter,
      },
    ],
  },
];
