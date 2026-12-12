export const profile = {
  name: "Ayush Rajak",
  role: "Full Stack Developer",
  location: "Satna, Madhya Pradesh, India",
  email: "ayurjk008@gmail.com",
  phone: "+91 7024677198",
  github: "https://github.com/Ayush-rajak-18",
  linktree: "https://linktr.ee/AyushRajak5",
  portfolio: "https://ayu-rjk.vercel.app/",
  linkedin: "https://www.linkedin.com/in/ayush-rajak-677a3a245/",
  instagram: "https://instagram.com/_ayu_sh__19",
  threads: "https://www.threads.com/_ayu_sh__19",
  snapchat: "https://www.snapchat.com/add/hey_imark?share_id=RsEisDOn7rI&locale=en-IN",
  whatsapp: "https://api.whatsapp.com/send?phone=917024677198",
  geeksforgeeks: "https://www.geeksforgeeks.org/user/ayushrajak5",
  resume: "/Ayush-Rajak-Resume.pdf",
  summary:
    "Full Stack Developer focused on building responsive products, reliable APIs and end-to-end web experiences. I enjoy turning practical problems into clean, useful software.",
  dsa: "900+",
};

export const projects = [
  {
    slug: "plantcare-ai",
    title: "PlantCare AI",
    eyebrow: "AI • RAG • Full Stack",
    category: "AI / Machine Learning",
    description:
      "AI-powered plant disease detection and personalized plant-care assistant. The project combines image-based disease prediction with retrieval-augmented guidance to help users understand plant health and care recommendations.",
    highlights: [
      "Plant disease image diagnosis workflow",
      "MobileNetV2-based image classification",
      "RAG-powered plant-care question answering",
      "React frontend with FastAPI backend",
      "JWT authentication and MongoDB data storage",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "FastAPI", "TensorFlow", "MobileNetV2", "MongoDB", "FAISS", "Sentence Transformers"],
    repo: "https://github.com/Ayush-rajak-18/PlantCare-AI-RAG",
    alternateRepo: "https://github.com/Ayush-rajak-18/PlantCare-AI",
    live: "https://plantcare-rag-ai.netlify.app/",
    preview: "https://plantcare-rag-ai.netlify.app/",
    featured: true,
    status: "Live demo",
    cover: "plant",
  },
  {
    slug: "learning-management-system",
    title: "The TechDevSec — LMS Frontend",
    eyebrow: "Frontend • EdTech",
    category: "Web Application",
    description:
      "A responsive learning management interface for browsing courses, enrolling in learning paths and tracking progress. Built with a focus on a clear, modern learning experience.",
    highlights: [
      "Responsive course browsing experience",
      "Course enrollment and progress-oriented UI",
      "Tailwind-based reusable interface",
      "REST API integration for dynamic content",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],
    repo: "https://github.com/Ayush-rajak-18/Frontend-LMS",
    live: "https://frontend-lms-iota.vercel.app/",
    preview: "https://frontend-lms-iota.vercel.app/",
    featured: true,
    status: "Live demo",
    cover: "lms",
  },
  {
    slug: "object-detection",
    title: "Real-Time Object Detection",
    eyebrow: "Computer Vision • Python",
    category: "AI / Machine Learning",
    description:
      "A computer-vision project focused on detecting and identifying objects from a live or supplied visual stream.",
    highlights: [
      "Python-based computer vision workflow",
      "Real-time object detection project",
      "Practical exploration of image-processing concepts",
    ],
    stack: ["Python", "Computer Vision", "OpenCV"],
    repo: "https://github.com/Ayush-rajak-18/real-time-object-detection-system",
    featured: true,
    status: "Source code",
    cover: "vision",
  },
  {
    slug: "resume-builder",
    title: "Resume Builder",
    eyebrow: "Web Development • Productivity",
    category: "Web Application",
    description:
      "A browser-based resume builder project designed to help users prepare and preview a resume through a web interface.",
    highlights: [
      "Resume creation workflow",
      "Live preview-oriented experience",
      "Deployed web application",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Ayush-rajak-18/resume-builder",
    live: "https://resume-builder-ten-wheat.vercel.app/",
    preview: "https://resume-builder-ten-wheat.vercel.app/",
    featured: true,
    status: "Live demo",
    cover: "resume",
  },
  {
    slug: "travel-booking",
    title: "Tour & Travels Booking Portal",
    eyebrow: "Full Stack • Team Project",
    category: "Web Application",
    description:
      "A travel packages booking portal developed during the Connecttrip internship. The experience focused on destination discovery, package filtering and booking-management workflows.",
    highlights: [
      "Destination search and package filtering",
      "Budget-based sorting and package discovery",
      "Booking management workflow",
      "Team-based development and collaboration",
    ],
    stack: ["React", "Next.js", "Tailwind CSS", "Node.js", "REST APIs", "Python", "MongoDB"],
    repo: "https://github.com/Ayush-rajak-18",
    live: "https://my-trip-two.vercel.app/",
    preview: "https://my-trip-two.vercel.app/",
    
    featured: false,
    status: "Internship project",
    cover: "travel",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript (ES6+)", "C", "C++", "Python", "Java"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Redux", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "Python"] },
  { group: "Databases", items: ["MongoDB", "MySQL", "SQL Queries"] },
  { group: "Tools & Platforms", items: ["Git", "GitHub", "Netlify", "Vercel", "VS Code", "n8n", "AWS", "RHEL"] },
  { group: "Core", items: ["Data Structures & Algorithms", "Problem Solving", "Agile Collaboration"] },
];

export const experience = [
  {
    company: "Connecttrip",
    role: "Full Stack Developer Intern",
    period: "July 2024 — January 2025",
    points: [
      "Developed and deployed a full-stack travel booking website and admin portal.",
      "Worked with React.js, Next.js, Tailwind CSS, Node.js, REST APIs, Python and MongoDB.",
      "Managed a six-member frontend team, supporting code quality and scalable UI design.",
    ],
  },
];

export const education = [
  { institution: "AKS University", course: "B.Tech — Computer Science Engineering", detail: "CGPA: 7.3", period: "2021 — 2025" },
  { institution: "Bal Bharti Public School", course: "Class XII — Madhya Pradesh Board", detail: "70.1%", period: "2020 — 2021" },
];

export const certifications = [
  { name: "Red Hat System Administrator (RHA124)", date: "January 2025" },
  { name: "Advanced Java Programming (AJP)", date: "November 2024" },
];

export const codingProfiles = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/",
    label: "Problem solving",
    detail: "Part of the 900+ combined DSA problems reported in my resume. Open platform profile to view current public stats.",
  },
  {
    name: "GeeksforGeeks",
    url: "https://www.geeksforgeeks.org/user/ayushrajak5",
    label: "DSA practice",
    detail: "Part of the 900+ combined DSA problems reported in my resume. Open platform profile to view current public stats.",
  },
];

export const socialLinks = [
  { name: "Portfolio", handle: "ayu-rjk.vercel.app", url: "https://ayu-rjk.vercel.app/", category: "Dev", badge: "Featured" },
  { name: "GitHub", handle: "@Ayush-rajak-18", url: "https://github.com/Ayush-rajak-18", category: "Dev", badge: "Code" },
  { name: "LinkedIn", handle: "ayush-rajak-677a3a245", url: "https://www.linkedin.com/in/ayush-rajak-677a3a245/", category: "Dev", badge: "Pro" },
  { name: "GeeksforGeeks", handle: "@ayushrajak5", url: "https://www.geeksforgeeks.org/user/ayushrajak5", category: "Dev", badge: "DSA" },
  { name: "WhatsApp", handle: "+91 70246 77198", url: "https://api.whatsapp.com/send?phone=917024677198", category: "Direct", badge: "Chat" },
  { name: "Instagram", handle: "@_ayu_sh__19", url: "https://instagram.com/_ayu_sh__19", category: "Social", badge: "Social" },
  { name: "Threads", handle: "@_ayu_sh__19", url: "https://www.threads.com/_ayu_sh__19", category: "Social", badge: "Feed" },
  { name: "Snapchat", handle: "hey_imark", url: "https://www.snapchat.com/add/hey_imark?share_id=RsEisDOn7rI&locale=en-IN", category: "Social", badge: "Snaps" },
  { name: "Linktree", handle: "@AyushRajak5", url: "https://linktr.ee/AyushRajak5", category: "Direct", badge: "Hub" },
];
