/* =====================================================================
   portfolio.js: ALL site content lives here.
   ---------------------------------------------------------------------
   Edit this file to update the website. Components only read from it.
   Empty strings ("") hide the related button / image / field.
   Files in /public are referenced with a leading "/" (e.g. "/me.jpg").
   ===================================================================== */

export const profile = {
  name: "Kavuru Shashidhar",
  firstName: "Shashidhar",
  brand: "KS",
  role: "Computer Science Engineering Student | Aspiring Software Development Engineer",
  tagline: "Curious Mind. Practical Builder. Future Engineer.",
  subheading: "Turning ideas into meaningful digital experiences.",
  description:
    "I'm a Computer Science Engineering student graduating in 2028, passionate about software development, problem-solving, and building practical applications.",
  availability: "Open to Software Development Internships",
  location: "Hyderabad, Telangana, India",

  // 1. Put your photo in /public (e.g. public/profile.jpg) and set "/profile.jpg"
  photo:  "/profile.jpg",
  // 2. Put your résumé in /public (e.g. public/resume.pdf) and set "/resume.pdf"
  resume: "",
  // 3. Your email (shown in Contact; "" hides it)
  email: "shashidharkavuru@gmail.com",

  links: {
    github: "https://github.com/shashidharkavuru",
    linkedin: "https://www.linkedin.com/in/kavuru-shashidhar-820439337/"
  }
};

/* Contact form backend.
   Create a free form at https://formspree.io and paste its ID (the part
   after /f/), or set VITE_FORMSPREE_ID in a .env file / Vercel settings.
   Until then the form clearly says it is not connected yet. */
export const contactForm = {
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || "mqpbbarw"
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];

export const about = {
  heading: "More than just code.",
  paragraphs: [
    "I enjoy understanding how applications really work: how a request travels from the browser to the server, how data is modelled in a database, and how small design choices change the experience for the person using it.",
    "My focus is software development and full-stack web development, backed by steady practice in data structures and algorithms. I like problems that have a clear right answer, and products that are genuinely useful to someone."
  ],
  interests: ["Software development", "Full-stack development", "Data structures & algorithms", "Problem-solving", "Practical application building"],
  pillars: [
    { word: "Learn", text: "Continuously explore technologies, and learn them properly from the fundamentals up.", color: "blue" },
    { word: "Build", text: "Convert ideas into working applications that people can actually use.", color: "lavender" },
    { word: "Improve", text: "Experiment, debug and grow: every bug fixed is something understood.", color: "coral" }
  ]
};

/* level: "comfortable" = used in projects, "learning" = currently learning.
   Change these honestly as your skills grow. */
export const skills = [
  {
    group: "Programming",
    icon: "Terminal",
    color: "blue",
    items: [
      { name: "C++", level: "comfortable" },
      { name: "JavaScript", level: "comfortable" },
      { name: "Python", level: "learning" }
    ]
  },
  {
    group: "Frontend",
    icon: "Layout",
    color: "lavender",
    items: [
      { name: "HTML", level: "comfortable" },
      { name: "CSS", level: "comfortable" },
      { name: "JavaScript", level: "comfortable" },
      { name: "React.js", level: "learning" }
    ]
  },
  {
    group: "Backend",
    icon: "Server",
    color: "coral",
    items: [
      { name: "Node.js", level: "comfortable" },
      { name: "Express.js", level: "comfortable" },
      { name: "EJS", level: "comfortable" }
    ]
  },
  {
    group: "Database",
    icon: "Database",
    color: "yellow",
    items: [{ name: "MongoDB", level: "comfortable" }]
  },
  {
    group: "Tools",
    icon: "Wrench",
    color: "sky",
    items: [
      { name: "Git", level: "comfortable" },
      { name: "GitHub", level: "comfortable" },
      { name: "VS Code", level: "comfortable" },
      { name: "Postman", level: "learning" }
    ]
  },
  {
    group: "Problem Solving",
    icon: "Brain",
    color: "navy",
    items: [{ name: "Data Structures & Algorithms", level: "comfortable" }]
  }
];

/* Projects
   - screenshots: put images in public/projects/ and list them, e.g.
     ["/projects/kanna-1.png", "/projects/kanna-2.png"].
     While empty, a designed placeholder preview is shown instead.
   - live / code: "" hides the button. */
export const projects = [
  {
    id: "agricycle",
    number: "01",
    title: "AgriCycle",
    kicker: "Agricultural intelligence platform",
    status: "Project",
    theme: "agri",
    summary:
      "A platform that brings crop planning, risk awareness and selling together, so farmers can make better decisions from sowing to sale.",
    description:
      "AgriCycle combines several farm decision tools in one web application. Farmers get crop recommendations, see weather risks for their area, manage farm records, follow market prices and list produce in a marketplace, with guidance for handling crops after harvest.",
    stack: ["React.js", "Vite", "Express.js", "MongoDB"],
    features: [
      "Crop recommendation",
      "Weather risk analysis",
      "Farm management",
      "Market intelligence",
      "Marketplace",
      "Multi-intelligence insights",
      "Post-harvest management"
    ],
    screenshots: [],
    live: "",
    code: "https://github.com/dharshashi641-web" // TODO: link the repo
  },
  {
    id: "kanna-gym-os",
    number: "02",
    title: "Kanna Gym OS",
    kicker: "Gym management dashboard",
    status: "Live",
    theme: "gym",
    summary: "A dashboard for running a gym day to day: members, memberships and payments in one place.",
    description:
      "Kanna Gym OS is a gym management dashboard deployed on Vercel. It helps a gym owner keep track of members, membership plans and payments, so it is easy to see who is active and who is due for renewal.",
    stack: ["Stack to be verified"], // TODO: replace with the exact technologies
    features: ["Member records", "Membership tracking", "Payment tracking", "Deployed on Vercel"],
    screenshots: [],
    live: "https://kanna-gym-os.vercel.app/",
    code: "https://github.com/dharshashi641-web" // TODO: link the repo
  },
  {
    id: "career-path-hub",
    number: "03",
    title: "Career Path Hub",
    kicker: "Career guidance for engineering students",
    status: "Work in progress",
    theme: "career",
    summary: "A guide that takes engineering students from first year to their first job, one academic year at a time.",
    description:
      "Career Path Hub (CareerPath AI) is a career guidance platform concept, currently being built. It lays out what to focus on in each academic year: skills to develop, projects to try, certifications worth doing, and how to prepare for internships and placements.",
    stack: ["Node.js", "Express.js", "EJS", "MongoDB"],
    features: [
      "Academic year roadmaps",
      "Skill development",
      "Project recommendations",
      "Internship preparation",
      "Certification guidance",
      "Placement preparation"
    ],
    screenshots: [],
    live: "",
    code: "https://github.com/dharshashi641-web" // TODO: link the repo
  }
];

/* Experience & certifications (newest first). Add dates when you have them.
   image: certificate image in public/certificates/, e.g. "/certificates/ibm.png" */
export const experience = [
  {
    type: "Internship",
    title: "Web Development Internship",
    org: "SkillCraft Technology",
    date: "",
    text: "Hands-on web development tasks as part of a virtual internship programme.",
    image: "",
    link: ""
  },
  {
    type: "Job simulation",
    title: "Technology Job Simulation",
    org: "Deloitte · Forage",
    date: "",
    text: "Virtual job simulation covering practical tasks from a technology consulting role.",
    image: "",
    link: ""
  },
  {
    type: "Certification",
    title: "Generative AI in Action",
    org: "IBM SkillsBuild",
    date: "",
    text: "Course on how generative AI works and how it is applied in real products.",
    image: "",
    link: ""
  }
];

export const achievements = [
  {
    title: "PromptWars Challenge",
    result: "Rank #539",
    text: "Competed in the PromptWars challenge.",
    image: "",
    link: ""
  }
];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    school: "Malla Reddy Engineering College",
    place: "Hyderabad",
    period: "2024 – 2028",
    score: "8.85",
    scoreUnit: "/10 CGPA",
    color: "blue"
  },
  {
    degree: "Intermediate",
    school: "Narayana Junior College",
    place: "",
    period: "Completed 2024", // TODO: confirm
    score: "93",
    scoreUnit: "% overall",
    color: "coral"
  }
];

export const journey = [
  {
    step: "01",
    title: "Explore",
    color: "blue",
    text: "Get curious about a problem or a technology. Read, look at how others solved it, and ask why it works the way it does.",
    example: "Asking how a gym could track members and payments more simply became Kanna Gym OS."
  },
  {
    step: "02",
    title: "Learn",
    color: "lavender",
    text: "Learn the fundamentals properly: data structures, how the web works, how a database stores data. Then practise until it sticks.",
    example: "Daily DSA practice in C++ on LeetCode and GeeksforGeeks."
  },
  {
    step: "03",
    title: "Build",
    color: "coral",
    text: "Turn the idea into a real, working application, small at first, then grow it one feature at a time.",
    example: "Building AgriCycle and Career Path Hub feature by feature."
  },
  {
    step: "04",
    title: "Improve",
    color: "yellow",
    text: "Debug, refactor and take feedback. Make it faster, clearer and more reliable, then start the loop again.",
    example: "Revisiting earlier code with what I have learned since, and making it cleaner."
  }
];
