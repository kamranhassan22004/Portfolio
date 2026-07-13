export type Project = {
  id: string;
  index: string;
  title: string;
  description: string;
  stack: string[];
  github: string;
  live: string;
};

export const projects: Project[] = [
  {
    id: "task-management",
    index: "01",
    title: "Task Management System",
    description:
      "A full-stack task management app for organizing work end to end — create boards, assign tasks, track status, and monitor progress from a single dashboard. Built on the MERN stack with a REST API backend and a responsive React interface.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github:
      "https://github.com/kamranhassan22004/Task-Management_system-Full-stackk-app",
    live: "https://task-management-system-full-stackk-delta.vercel.app/",
  },
  {
    id: "note-management",
    index: "02",
    title: "Note Management System",
    description:
      "A clean note-taking application built to create, organize, edit, and manage personal notes with a fast, distraction-free full-stack structure and persistent storage.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/kamranhassan22004/Note-Management-System",
    live: "https://note-management-system-um32.vercel.app/",
  },
  {
    id: "realtime-chat",
    index: "03",
    title: "Real-Time Chat App",
    description:
      "A real-time messaging application powered by Socket.io, supporting instant bi-directional communication between users with live message delivery and a responsive chat interface.",
    stack: ["React", "Node.js", "Socket.io", "Express"],
    github:
      "https://github.com/kamranhassan22004/Real-Time-Chat-App-Using-Socket.io",
    live: "https://real-time-chat-app-using-socket-io-eight.vercel.app/",
  },
  {
    id: "budget-tracker",
    index: "04",
    title: "Budget & Expense Tracker",
    description:
      "A personal finance dashboard for logging income and expenses, visualizing spending patterns, and staying on top of monthly budgets with a clean, data-first interface.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/kamranhassan22004/Budget-expense-tracker",
    live: "https://budget-expense-tracker-1sou.vercel.app/",
  },
  {
    id: "coffeeverse",
    index: "05",
    title: "Coffeverse — E-Commerce Store",
    description:
      "A full-featured e-commerce storefront for a coffee brand, with product browsing, cart management, and checkout flow, wrapped in a warm, product-focused UI.",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/kamranhassan22004/E-Commerce--Coffeverse",
    live: "https://e-commerce-coffeverse-klry.vercel.app/",
  },
  {
    id: "blog-auth",
    index: "06",
    title: "Blog Platform with Authentication",
    description:
      "A full-stack blogging platform with secure user authentication, letting writers create, publish, and manage posts while readers browse a clean article feed.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github:
      "https://github.com/kamranhassan22004/Blog-website-With-Authentication",
    live: "https://blog-website-with-authentication-3c.vercel.app/",
  },
  {
    id: "admin-dashboard",
    index: "07",
    title: "Admin Dashboard",
    description:
      "A premium admin dashboard with data visualizations, tables, and management views — built for monitoring metrics and handling day-to-day operational data at a glance.",
    stack: ["React", "Next.js", "Tailwind CSS", "Recharts"],
    github: "https://github.com/kamranhassan22004/admin-Dashboard",
    live: "https://admin-dashboard-phi-two-78.vercel.app/dashboard",
  },
];

export const skills = [
  {
    group: "MERN Stack",
    items: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
  {
    group: "Frontend",
    items: [
      "JavaScript",
      "Next.js",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Responsive UI",
    ],
  },
  {
    group: "Databases & Auth",
    items: ["MongoDB", "SQL", "Firebase", "Supabase Auth"],
  },
  {
    group: "Also Known",
    items: ["Python", "Java", "ASP.NET", "Git", "GitHub"],
  },
];

export const socials = {
  github: "https://github.com/kamranhassan22004",
  email: "kamranhassan20044@gmail.com",
  phone: "+92 348 2394603",
};
