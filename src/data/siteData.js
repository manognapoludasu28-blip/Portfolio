export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  name: 'Poludasu Manogna',
  role: 'Software Developer & AI Developer',
  intro:
    'B.Tech graduate in AI & Data Science building intelligent applications, full-stack systems, and data-driven products - from healthcare AI to interview analytics and safety automation.',
  primaryCta: 'View Projects',
  secondaryCta: 'Contact Me',
  stats: [
    { value: 'AI & DS', label: 'B.Tech stream' },
    { value: '8.8', label: 'CGPA' },
    { value: '4', label: 'Applied projects' },
  ],
}

export const about = {
  eyebrow: 'About',
  heading: 'AI-focused software developer with a builder mindset.',
  paragraph:
    'I am focused on AI development, full-stack engineering, and automation systems that solve practical problems. My project work connects Python, React, APIs, analytics, and machine learning into products that are clear to use and useful in real situations.',
  snapshot: {
    label: 'Profile Snapshot',
    title: 'B.Tech - AI & Data Science',
    detail: 'VVIT - CGPA 8.8',
  },
}

export const aboutFeatures = [
  {
    title: 'ACM & Campus Leadership',
    description:
      'Active ACM member and contributor involved in technical communities, collaborative learning initiatives, and student-driven innovation activities. Participated in organizing and hosting technical events, guest lectures, and engagement sessions through Catch Up club activities.',
    icon: 'leadership',
  },
  {
    title: 'German Language & Outreach',
    description:
      'Built practical communication skills in the German language and participated in academic language outreach initiatives. Invited to conduct and support German language sessions for students across other colleges.',
    icon: 'language',
  },
  {
    title: 'AI & Automation Focus',
    description:
      'Strongly interested in AI development and intelligent automation systems. Built foundational AI projects focused on solving real-world problems across healthcare, analytics, and automation workflows while also exploring RPA technologies.',
    icon: 'automation',
  },
]

export const skills = [
  {
    title: 'Programming',
    signal: 'Core logic',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    title: 'Frontend',
    signal: 'Interfaces',
    items: ['React', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Backend',
    signal: 'APIs',
    items: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    title: 'AI/ML',
    signal: 'Models',
    items: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    title: 'Data & Visualization',
    signal: 'Insights',
    items: ['Power BI', 'Tableau', 'MySQL', 'SQLite'],
  },
  {
    title: 'Automation/RPA',
    signal: 'Workflows',
    items: ['UiPath'],
  },
  {
    title: 'Tools',
    signal: 'Delivery',
    items: ['Git', 'GitHub'],
  },
]

export const projects = [
  {
    title: 'Vita AI',
    description:
      'Healthcare assistant concept that combines user health inputs, phone-sensor context, and AI-assisted analysis to support early awareness and guided next steps.',
    purpose: 'Accessible health monitoring and insight generation without dedicated hardware.',
    problem:
      'Health inputs, symptoms, and sensor context are scattered across separate tools.',
    architecture:
      'React UI, FastAPI services, SQLite records, and Python analytics pipelines.',
    ai:
      'Scikit-learn, Pandas, and NumPy workflows for preparation, scoring, and insight generation.',
    impact:
      'Makes everyday health tracking clearer for early screening and follow-up conversations.',
    meta: { label: 'Healthcare AI', year: '2025' },
    metrics: ['Sensor-informed flow', 'AI risk scoring', 'Health records'],
    tags: ['Python', 'FastAPI', 'SQLite', 'Scikit-learn', 'NumPy', 'Pandas'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Hirezor',
    description:
      'AI interview analyzer that evaluates candidate responses using speech, text, and video-based signals to support structured interview review.',
    purpose: 'Make interview feedback more consistent, explainable, and easier to review.',
    problem:
      'Interview review becomes subjective when response quality and communication signals are unstructured.',
    architecture:
      'Candidate UI, media pipeline, NLP analysis, scoring logic, and recruiter summaries.',
    ai:
      'NLP plus speech/video processing for response analysis and interview-quality indicators.',
    impact:
      'Creates clearer feedback loops for recruiters and candidates.',
    meta: { label: 'NLP / CV', year: '2025' },
    metrics: ['NLP scoring', 'Speech signals', 'Video review'],
    tags: ['Python', 'NLP', 'Speech Recognition', 'Video Processing', 'Scikit-learn'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Student Results Dashboard',
    description:
      'Academic analytics dashboard that converts result data into performance views, trend summaries, and decision-ready insights for educators.',
    purpose: 'Help teams understand academic performance patterns without manually scanning spreadsheets.',
    problem:
      'Academic result data is slow to interpret across rows, subjects, and semesters.',
    architecture:
      'SQL preparation, Power BI/Tableau dashboards, and React-ready reporting views.',
    ai:
      'Pipeline structured for trend analysis, early-risk detection, and anomaly-aware reporting.',
    impact:
      'Improves visibility into strengths, gaps, and course-level performance patterns.',
    meta: { label: 'Analytics', year: '2024' },
    metrics: ['Performance trends', 'Subject insights', 'Decision dashboard'],
    tags: ['Power BI', 'Tableau', 'React', 'SQL', 'Python'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Inno-cover',
    description:
      'Computer-vision safety automation project for monitoring child-safety scenarios and triggering timely alerts when risk conditions are detected.',
    purpose: 'Use automation and visual intelligence to improve real-time safety awareness.',
    problem:
      'Unsafe conditions need fast alerts when manual monitoring is inconsistent.',
    architecture:
      'Camera input, lightweight vision model, event logic, alert layer, and status UI.',
    ai:
      'TensorFlow vision workflow for object/state detection and real-time classification.',
    impact:
      'Connects AI, automation, and alerting into a practical safety-focused prototype.',
    meta: { label: 'Computer Vision', year: '2024' },
    metrics: ['Real-time alerts', 'Vision model', 'Safety automation'],
    tags: ['Python', 'TensorFlow', 'NumPy', 'Automation'],
    github: '#',
    demo: '#',
  },
]

export const experience = [
  {
    role: 'Data Analyst Intern',
    company: 'Analytics Career Connect',
    period: 'Internship',
    track: 'Analytics',
    summary:
      'Worked through analytics workflows involving data cleaning, reporting, visualization, and business insight generation.',
    impact:
      'Converted raw datasets into clearer reports and decision-support views.',
    technologies: ['Python', 'SQL', 'Power BI', 'Tableau'],
    skills: ['Data cleaning', 'Dashboarding', 'Insight communication'],
  },
  {
    role: 'Artificial Intelligence Intern',
    company: 'Infosys AI Internship',
    period: 'Virtual Internship',
    track: 'AI Systems',
    summary:
      'Completed AI-focused learning and applied model-building concepts across practical problem-solving modules.',
    impact:
      'Strengthened understanding of model workflows, AI use cases, and applied ML thinking.',
    technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'NumPy'],
    skills: ['Model workflows', 'AI fundamentals', 'Problem framing'],
  },
  {
    role: 'Python for Data Science Intern',
    company: 'Infosys Springboard',
    period: 'Training Internship',
    track: 'Data Science',
    summary:
      'Built confidence in Python-based data science foundations, including analysis, manipulation, and visualization workflows.',
    impact:
      'Improved ability to prepare data and communicate analytical findings through code-driven workflows.',
    technologies: ['Python', 'Pandas', 'NumPy', 'SQL'],
    skills: ['Data manipulation', 'Statistics basics', 'Visualization'],
  },
]

export const certifications = [
  {
    title: 'Microsoft Azure Certification',
    issuer: 'Infosys Springboard',
    category: 'Cloud',
    date: 'Mar 9, 2026',
    image: '/certifications/microsoft azure.jpeg',
  },
  {
    title: 'Artificial Intelligence Primer',
    issuer: 'Infosys Springboard',
    category: 'AI',
    date: 'Apr 12, 2026',
    image: '/certifications/AI primer.jpeg',
  },
  {
    title: 'UiPath Automation Explorer',
    issuer: 'UiPath Academy',
    category: 'Automation',
    date: 'May 5, 2025',
    image: '/certifications/ui path .jpeg',
  },
  {
    title: 'Google Cloud Generative AI',
    issuer: 'Google Cloud Skills Boost',
    category: 'Generative AI',
    date: 'Sep 2024',
    image: '/certifications/google cloud skills boost.jpeg',
  },
  {
    title: 'Machine Learning using Python',
    issuer: 'Infosys Springboard',
    category: 'Machine Learning',
    date: 'Apr 27, 2025',
    image: '/certifications/machine learning using python.jpeg',
  },
  {
    title: 'Generative AI Unleashing',
    issuer: 'Infosys Springboard',
    category: 'Generative AI',
    date: 'Apr 4, 2026',
    image: '/certifications/WhatsApp Image 2026-05-16 at 9.10.28 AM.jpeg',
  },
  {
    title: 'Python for Data Science',
    issuer: 'Infosys Springboard',
    category: 'Data Science',
    date: 'Apr 10, 2025',
    image: '/certifications/python for datascience.jpeg',
  },
  {
    title: 'HackerRank SQL',
    issuer: 'HackerRank',
    category: 'SQL',
    date: 'Oct 10, 2024',
    image: '/certifications/hackerranksql.jpeg',
  },
  {
    title: 'Object Oriented Programming through Java',
    issuer: 'CodeTantra',
    category: 'Java',
    date: 'Nov 23, 2024',
    image: '/certifications/oops through java.jpeg',
  },
  {
    title: 'CodeChef Java',
    issuer: 'CodeChef',
    category: 'Java',
    date: 'Feb 16, 2026',
    image: '/certifications/java codechef.jpeg',
  },
  {
    title: 'TCS iON Career Edge',
    issuer: 'TCS iON',
    category: 'Career Readiness',
    date: 'Feb 15, 2026',
    image: '/certifications/tcs ion.jpeg',
  },
  {
    title: 'UiPath Academy Automation Explorer',
    issuer: 'UiPath Academy',
    category: 'RPA',
    date: 'May 5, 2025',
    image: '/certifications/diploma of completion.jpeg',
  },
  {
    title: 'Gemini in Google Drive',
    issuer: 'Google Cloud / Simplilearn',
    category: 'Workspace AI',
    date: 'Sep 9, 2024',
    image: '/certifications/gen ai google cloud.jpeg',
  },
  {
    title: 'AWS Cloud Foundations',
    issuer: 'AWS Academy',
    category: 'Cloud',
    date: 'Apr 12, 2026',
    image: '/certifications/ACP.jpeg',
  },
]

export const resume = {
  title: 'Ready for recruiter review.',
  description:
    'View or download my resume for a concise overview of education, projects, internships, and technical skills in AI and software development.',
  fileUrl: '/resume.pdf',
  fileName: 'Poludasu_Manogna_Resume.pdf',
  downloadLabel: 'Download Resume',
}

export const sectionCopy = {
  skills: {
    eyebrow: 'Skills',
    title: 'A compact stack map for AI products and software systems.',
    description:
      'Languages, frameworks, models, data tools, automation platforms, and delivery tools organized as one connected developer ecosystem.',
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Selected systems with clear product and technical depth.',
    description:
      'AI, analytics, and automation projects structured around the problem solved, stack decisions, and real-world usefulness.',
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Industry learning mapped as a technical timeline.',
    description:
      'Internship and training experience across analytics, AI systems, and Python-based data science.',
  },
  certifications: {
    eyebrow: 'Certifications',
    title: 'Verified credentials across AI, cloud, automation, and programming.',
    description:
      'A compact certificate wall with readable previews and fast fullscreen review.',
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's connect.",
    description:
      'Open to software developer and AI developer roles. Reach out for collaborations, internships, or full-time opportunities.',
  },
}

export const contactLinks = [
  {
    label: 'Email',
    value: 'poludasu.manogna@gmail.com',
    href: 'mailto:poludasu.manogna@gmail.com',
    icon: 'mail',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/manogna',
    href: 'https://linkedin.com/in/manogna',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    value: 'github.com/manogna',
    href: 'https://github.com/manogna',
    icon: 'github',
  },
]

export const footerLinks = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/manogna',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/manogna',
    icon: 'github',
  },
  {
    label: 'Email',
    href: 'mailto:poludasu.manogna@gmail.com',
    icon: 'mail',
  },
]
