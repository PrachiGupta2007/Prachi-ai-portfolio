/**
 * Portfolio Data for Prachi Gupta
 * All information, URLs, and skills can be easily updated in this file.
 */

export const PERSONAL_INFO = {
  name: "Prachi Gupta",
  role: "B.Tech CSE (AI & ML) Student | Aspiring AI Engineer",
  university: "GLA University, Mathura",
  degree: "B.Tech in Computer Science & Engineering (Specialization in AI & ML)",
  location: "Mathura, Uttar Pradesh, India",
  tagline: "Building my skills in AI, machine learning, data, and software development — one project at a time.",
  bio: `I am a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at GLA University, Mathura. 

My journey is focused on understanding how data and intelligent algorithms can be combined to solve practical problems. I believe the most effective way to learn is through hands-on implementation — whether that means exploring datasets, building analytical dashboards, or experimenting with predictive models.

Currently, I am strengthening my foundation in Python, machine learning workflows, data visualization, and software development with the long-term goal of becoming a dedicated AI Engineer.`,
  ctaText: "Let's connect, learn, and build something meaningful.",
  
  // Replace these placeholders with your actual social profile links
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN_URL",
    github: "https://github.com/YOUR_GITHUB_URL",
  }
};

/**
 * Skill proficiency categories:
 * - "Building With"     : Actively applying in projects
 * - "Comfortable"       : Solid conceptual understanding & regular usage
 * - "Currently Learning": Deepening knowledge and practicing
 * - "Exploring"         : Experimenting with new concepts and frameworks
 */
export const SKILL_STATUS_COLORS = {
  "Building With": "text-cyan-400 bg-cyan-950/40 border-cyan-500/30",
  "Comfortable": "text-emerald-400 bg-emerald-950/40 border-emerald-500/30",
  "Currently Learning": "text-indigo-400 bg-indigo-950/40 border-indigo-500/30",
  "Exploring": "text-purple-400 bg-purple-950/40 border-purple-500/30",
};

export const SKILL_CATEGORIES = [
  {
    title: "Programming",
    description: "Core languages for logic building and software development",
    skills: [
      { name: "Python", status: "Building With", icon: "Code2" },
      { name: "Java", status: "Comfortable", icon: "Coffee" },
      { name: "SQL", status: "Building With", icon: "Database" },
    ]
  },
  {
    title: "Data & ML",
    description: "Libraries and concepts for data manipulation and predictive models",
    skills: [
      { name: "Pandas", status: "Building With", icon: "Table2" },
      { name: "NumPy", status: "Building With", icon: "Binary" },
      { name: "Scikit-learn", status: "Currently Learning", icon: "Cpu" },
      { name: "Machine Learning", status: "Currently Learning", icon: "Brain" },
      { name: "Data Analysis", status: "Building With", icon: "LineChart" },
    ]
  },
  {
    title: "Visualization",
    description: "Transforming raw numbers into intuitive visual insights",
    skills: [
      { name: "Matplotlib", status: "Building With", icon: "BarChart3" },
      { name: "Seaborn", status: "Building With", icon: "PieChart" },
      { name: "Data Visualization", status: "Building With", icon: "Sparkles" },
    ]
  },
  {
    title: "Web Development",
    description: "Building responsive interfaces and lightweight service backends",
    skills: [
      { name: "HTML", status: "Comfortable", icon: "FileCode" },
      { name: "CSS", status: "Comfortable", icon: "Palette" },
      { name: "JavaScript", status: "Comfortable", icon: "FileJson" },
      { name: "Flask", status: "Exploring", icon: "Server" },
    ]
  },
  {
    title: "Tools & Environments",
    description: "Version control and interactive development environments",
    skills: [
      { name: "Git", status: "Comfortable", icon: "GitBranch" },
      { name: "GitHub", status: "Comfortable", icon: "Github" },
      { name: "Jupyter Notebook", status: "Building With", icon: "BookOpen" },
      { name: "Google Colab", status: "Building With", icon: "Cloud" },
    ]
  }
];

export const FEATURED_PROJECT = {
  title: "Sales Analytical Dashboard",
  tagline: "Data Analytics & Interactive Business Intelligence",
  description: "An interactive sales analytics dashboard designed to transform sales data into clear, useful business insights through data analysis and visualization.",
  highlights: [
    "Clean data ingestion and preprocessing using Python & Pandas",
    "Interactive KPI cards for total revenue, average order value, and profit margins",
    "Categorical breakdown charts highlighting top-performing product lines",
    "Temporal trend visualizations to identify sales patterns and seasonality"
  ],
  techStack: [
    "Python",
    "Pandas",
    "Data Analysis",
    "Data Visualization",
    "Dashboard / Analytics"
  ],
  // Easy to update with real links later
  links: {
    liveDemo: "YOUR_PROJECT_LIVE_URL", // replace with actual live demo URL or leave as placeholder
    github: "https://github.com/YOUR_GITHUB_URL/sales-analytics-dashboard",
  }
};

export const LEARNING_JOURNEY = [
  {
    step: "01",
    phase: "Learning",
    title: "Programming Fundamentals",
    description: "Building solid foundations in object-oriented programming, data structures, algorithms, and logic with Python and Java.",
    status: "Completed & Continuous"
  },
  {
    step: "02",
    phase: "Building",
    title: "Data Analysis & Visualization",
    description: "Mastering Pandas, NumPy, SQL, Matplotlib, and Seaborn to clean, analyze, and uncover actionable insights from real-world datasets.",
    status: "Active Focus"
  },
  {
    step: "03",
    phase: "Building",
    title: "Machine Learning & Modeling",
    description: "Studying supervised and unsupervised learning algorithms with Scikit-learn, feature engineering, and model evaluation metrics.",
    status: "Active Focus"
  },
  {
    step: "04",
    phase: "Improving",
    title: "Practical AI & Web Integration",
    description: "Integrating ML models with lightweight web backends (like Flask) and interactive dashboard interfaces for end-user utility.",
    status: "In Progress"
  },
  {
    step: "05",
    phase: "AI Engineering",
    title: "Scalable Intelligent Systems",
    description: "Progressing toward deep learning architectures, neural networks, model optimization, and production-grade AI systems.",
    status: "Upcoming Goal"
  }
];

export const CURRENTLY_EXPLORING = [
  {
    title: "Machine Learning",
    description: "Supervised and unsupervised algorithms, model evaluation techniques, and classification/regression pipelines.",
    icon: "Brain"
  },
  {
    title: "Artificial Intelligence",
    description: "Core AI concepts, search heuristics, pattern recognition, and the theoretical underpinnings of intelligent agents.",
    icon: "Sparkles"
  },
  {
    title: "Data Analytics",
    description: "Exploratory data analysis (EDA), statistical pattern discovery, data cleaning, and actionable visualization.",
    icon: "TrendingUp"
  },
  {
    title: "Building Practical ML Projects",
    description: "Applying theoretical algorithms to messy real-world datasets to build functioning, end-to-end applications.",
    icon: "Layers"
  },
  {
    title: "Improving Python & Problem-Solving",
    description: "Deepening Python idioms, writing clean modular code, and optimizing computational efficiency.",
    icon: "Code2"
  },
  {
    title: "AI Engineering Concepts",
    description: "Understanding model deployment considerations, inference pipelines, and scalable software architecture for AI.",
    icon: "Cpu"
  }
];
