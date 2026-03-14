export const portfolioData = {
  // ─── Personal ────────────────────────────────────────────────
  name: "Kavyansh Kapoor",
  firstName: "Kavyansh",
  lastName: "Kapoor",
  title: "Data Analyst & AI / ML Developer",
  roles: [
    "AI / ML Developer",
    "Data Analyst",
    "Full-Stack Developer",
    "Computer Vision Engineer",
    "Research-Driven Builder",
  ],
  bio: "A passionate CSE student from VIT Bhopal, building AI-powered solutions, computer vision systems and optimization-driven models to solve real-world problems.",
  introduction:
    "I am a Computer Science engineering student at VIT Bhopal with a strong interest in building solutions powered by Artificial Intelligence, Machine Learning and Data Analytics. I enjoy developing systems that combine smart algorithms with scalable software — whether it's a computer vision project, a RAG-based chatbot, or an optimization-based research problem.\n\nMy hands-on experience includes Python, TensorFlow, PyTorch, OpenCV, NLP, LangChain, React and full-stack development. I like taking ownership of projects from idea to deployment — including data preprocessing, model design, backend integration and delivering complete end-to-end applications.",
  availableForWork: true,

  // ─── Skills ──────────────────────────────────────────────────
  skills: [
    {
      category: "Programming Languages",
      icon: "💻",
      items: [
        { name: "Python", level: 92 },
        { name: "JavaScript", level: 80 },
        { name: "Java", level: 70 },
        { name: "C / C++", level: 65 },
        { name: "SQL", level: 75 },
      ],
    },
    {
      category: "Frameworks",
      icon: "🧩",
      items: [
        { name: "React", level: 78 },
        { name: "Node.js", level: 72 },
        { name: "Flask / FastAPI", level: 80 },
      ],
    },
    {
      category: "AI / ML",
      icon: "🤖",
      items: [
        { name: "TensorFlow", level: 82 },
        { name: "PyTorch", level: 78 },
        { name: "OpenCV", level: 85 },
        { name: "LangChain / RAG", level: 80 },
        { name: "Pandas · NumPy", level: 88 },
        { name: "Scikit-learn", level: 80 },
      ],
    },
    {
      category: "Tools & Infra",
      icon: "🔧",
      items: [
        { name: "MongoDB", level: 70 },
        { name: "Redis", level: 65 },
        { name: "Celery", level: 65 },
        { name: "FAISS", level: 72 },
        { name: "Git / GitHub", level: 85 },
      ],
    },
  ],

  // ─── Projects ────────────────────────────────────────────────
  projects: [
    {
      title: "Automatic Number Plate Recognition (ANPR)",
      description:
        "Real-time ANPR system to detect and recognize license plates from video streams. Improved recognition through optimized preprocessing with an asynchronous backend.",
      category: "Machine Learning",
      technologiesUsed: ["Python", "OpenCV", "TensorFlow", "Flask", "Celery", "Redis"],
      githubLink: "",
      demoLink: "",
      featured: true,
    },
    {
      title: "Campus Connect Chatbot (RAG-based)",
      description:
        "RAG-powered chatbot that answers campus queries using semantic search over a custom vector store with FAISS, delivering high precision in context retrieval.",
      category: "Machine Learning",
      technologiesUsed: ["Python", "LangChain", "Rasa", "FAISS"],
      githubLink: "https://github.com/Kavix28/CHATBOT",
      demoLink: "",
      featured: true,
    },
    {
      title: "Dhawan & Associates Legal Website",
      description:
        "Responsive website for a legal firm with modern UI, secure authentication, and clean REST APIs. Improved client engagement and online presence.",
      category: "Web Development",
      technologiesUsed: ["React", "Node.js", "REST APIs"],
      githubLink: "",
      demoLink: "https://dhawanandassociates.in",
      featured: true,
    },
    {
      title: "Conjugate Gradient Descent — Interval Uncertainty",
      description:
        "Research on conjugate gradient descent methods for optimization problems under interval uncertainty, presented at RDNOPA 2025 & ICONA 2025 at BHU.",
      category: "Research",
      technologiesUsed: ["Python", "NumPy", "Optimization", "Interval Methods"],
      githubLink: "",
      demoLink: "",
      featured: false,
    },
  ],

  // ─── Experience ───────────────────────────────────────────────
  experience: [
    {
      company: "School of Computing Science & Engineering, VIT Bhopal",
      role: "Researcher — Optimization of Newton–Raphson & Interval Methods",
      duration: "2025",
      type: "Research",
      achievements: [
        "Explored enhanced Newton–Raphson and interval-based gradient methods.",
        "Validated approaches on benchmark multi-objective optimization problems.",
        "Paper accepted at RDNOPA 2025 & ICONA 2025 (BHU).",
      ],
    },
    {
      company: "Banaras Hindu University, Varanasi (RDNOPA 2025 & ICONA 2025)",
      role: "Conference Presenter",
      duration: "Oct 2025",
      type: "Research",
      achievements: [
        "Presented 'Conjugate Gradient Descent Method for Optimization Problems Under Interval Uncertainty'.",
        "Indo-French seminar and international conference on nonlinear optimization.",
      ],
    },
    {
      company: "Freelance / Client Work (Dhawan & Associates)",
      role: "Full-Stack Developer",
      duration: "2024",
      type: "Freelance",
      achievements: [
        "Delivered full production-ready legal firm website.",
        "Handled requirements gathering, UI design, backend APIs and deployment.",
        "Improved client's digital presence significantly.",
      ],
    },
  ],

  // ─── Education ────────────────────────────────────────────────
  education: [
    {
      institution: "VIT Bhopal University",
      degree: "B.Tech in Computer Science & Engineering",
      duration: "2023 – Present",
      description: "Specializing in AI, ML, optimization, algorithms and system design.",
    },
    {
      institution: "Father Agnel School, Noida",
      degree: "Senior Secondary (Science)",
      duration: "2021 – 2023",
      description: "Physics, Chemistry, Mathematics with a strong foundation in problem-solving.",
    },
  ],

  // ─── Certifications ───────────────────────────────────────────
  certifications: [
    {
      title: "Introduction to Machine Learning",
      issuer: "NPTEL · IIT Madras",
      date: "Jan–Apr 2025",
      description:
        "12-week NPTEL course covering core ML algorithms, model evaluation, overfitting/underfitting. Secured an overall score of 82%.",
      link: "",
    },
    {
      title: "The Bits and Bytes of Computer Networking",
      issuer: "Google · Coursera",
      date: "Dec 2025",
      description:
        "Completed coursework on computer networking fundamentals including TCP/IP, routing, DNS, HTTP.",
      link: "https://coursera.org/verify/4MUCIKCEOS7F",
    },
    {
      title: "Technology Job Simulation",
      issuer: "Deloitte · Forage",
      date: "July 2025",
      description:
        "Completed Deloitte Technology virtual job simulation focusing on coding tasks aligned with consulting-style engineering workflows.",
      link: "",
    },
    {
      title: "GenAI Powered Data Analytics Job Simulation",
      issuer: "Tata · Forage",
      date: "July 2025",
      description:
        "Worked on EDA, AI-based delinquency prediction, data storytelling and designing an AI-driven collections strategy.",
      link: "",
    },
    {
      title: "RDNOPA 2025 & ICONA 2025 — Conference Participation",
      issuer: "Banaras Hindu University & ENSTA Paris",
      date: "Oct 29–31, 2025",
      description:
        "Presented 'Conjugate Gradient Descent Method for Optimization Problems Under Interval Uncertainty'.",
      link: "",
    },
  ],

  // ─── Achievements ─────────────────────────────────────────────
  achievements: [
    {
      year: "2025",
      title: "Research in Optimization & Interval Methods",
      description:
        "Working on interval quasi-Newton and conjugate gradient-based techniques for robust multi-objective optimization.",
    },
    {
      year: "2025",
      title: "Conference Presentation at RDNOPA 2025 (BHU)",
      description:
        "International presentation at Indo-French seminar on nonlinear optimization hosted by BHU.",
    },
    {
      year: "2024",
      title: "Client-Facing Web Delivery",
      description:
        "Delivered production-ready full-stack portfolio website for Dhawan & Associates.",
    },
  ],

  // ─── Social Links ─────────────────────────────────────────────
  socialLinks: {
    github: "https://github.com/Kavix28",
    linkedin: "https://www.linkedin.com/in/kavyansh-kapoor-a8052028a/",
    email: "kavyakapoor28i@gmail.com",
  },

  // ─── Contact ──────────────────────────────────────────────────
  contact: {
    email: "kavyakapoor28i@gmail.com",
    phone: "+91 9958277244",
    location: "VIT Bhopal University, Madhya Pradesh, India",
    web3formsKey: "370e461a-82c9-4663-8b13-b76905fe5ca7",
  },

  // ─── GitHub username for API integration ──────────────────────
  githubUsername: "Kavix28",
};

export type PortfolioData = typeof portfolioData;
