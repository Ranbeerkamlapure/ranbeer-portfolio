export const profile = {
  name: 'Ranbeer Kamlapure',
  location: 'Solapur, Maharashtra, India',
  email: 'ranbeerk036@gmail.com',
  github: 'https://github.com/RanbeerKamlapure',
  linkedin: 'https://www.linkedin.com/in/ranbeer-kamlapure-77b514259/',
  headline: 'I build practical web applications as a backend-focused full-stack developer.',
  identity: 'Full-Stack Developer',
  secondary: 'Backend Development and Software Engineering',
  about: [
    'I’m Ranbeer Kamlapure. I study Electronics and Computer Engineering at Walchand Institute of Technology, Solapur, and expect to graduate in 2027.',
    'I like tracing what happens between a click in the browser and a change in the database. I build full-stack web apps with JavaScript, Node.js, Express.js and MongoDB, with a focus on REST APIs, authentication and database design.',
    'Two projects shaped my interest in backend engineering. In Orbit, I learned how to limit edits to the owner of a property listing. In Samjhao, an AI app that explains documents in three languages, I learned how to keep each user’s history separate.',
  ],
  languages: ['English', 'Hindi', 'Marathi', 'Kannada'],
}

export const navLinks = [
  { id: 'signal', label: 'Home' },
  { id: 'human', label: 'About' },
  { id: 'craft', label: 'Skills' },
  { id: 'proof', label: 'Projects' },
  { id: 'evolution', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const mindPoints = [
  {
    title: 'Learn by building',
    body: 'I pick up systems by implementing them — routes, schemas, validation, and error paths — then refining until the architecture is explainable.',
  },
  {
    title: 'Backend as the spine',
    body: 'Most of my depth sits in Node.js, Express, and MongoDB: modular MVC, middleware, REST/CRUD, and server-side validation.',
  },
  {
    title: 'Frontend that serves the system',
    body: 'I use React, EJS, and solid HTML/CSS/JS to surface data clearly — interfaces that respect the API contract rather than hide it.',
  },
  {
    title: 'Fundamentals first',
    body: 'DSA in Java, software engineering habits, and careful reading of how APIs, databases, and clients collaborate.',
  },
]

export const skillGroups = [
  {
    label: 'Languages',
    items: ['JavaScript', 'Java', 'Python (project exposure)'],
  },
  {
    label: 'Frontend',
    items: ['HTML5', 'CSS3', 'React.js', 'Bootstrap', 'EJS'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'RESTful APIs'],
  },
  {
    label: 'Databases',
    items: ['MongoDB', 'Mongoose', 'SQL', 'MySQL'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'Hoppscotch', 'VS Code'],
  },
]

export const projects = [
  {
    id: 'orbit',
    title: 'Orbit',
    role: 'A full-stack property listing platform.',
    featured: true,
    screenshot: {
      src: '/projects/orbit.webp',
      width: 1230,
      height: 900,
      caption: 'Property listings',
      alt: 'Orbit’s category filters and six sample properties with photos and prices.',
    },
    problem:
      'Renters need to compare photos, prices and reviews in one place. Hosts need to keep their listings up to date without giving other users permission to edit them.',
    decisions: [
      'I used Passport.js for sign-in and stored sessions in MongoDB to keep login state outside the Express process.',
      'Express middleware checks ownership before a listing can be edited or deleted, even if a request skips the UI.',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose', 'Passport.js', 'EJS', 'Bootstrap 5', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Ranbeerkamlapure/Orbit',
    demo: 'https://orbit-d5q8.onrender.com/listings',
  },
  {
    id: 'samjhao',
    title: 'Samjhao',
    role: 'An AI document explainer in three languages.',
    featured: true,
    screenshot: {
      src: '/projects/samjhao.webp',
      width: 1280,
      height: 748,
      caption: 'Document explainer home page',
      alt: 'Samjhao’s home page with an example electricity bill summary, amount due and next step.',
    },
    problem:
      'It’s easy to miss a deadline or a fee in unfamiliar paperwork. Samjhao turns a photo of a bill, notice or agreement into plain English, Hindi or Marathi.',
    decisions: [
      'Sharp resizes large photos before Gemini extracts amounts, dates, warnings and next steps.',
      'MongoDB stores the explanation and document details without the uploaded photo. History queries use the signed-in user’s ID.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Gemini API', 'Sharp', 'JWT', 'bcrypt.js'],
    github: 'https://github.com/Ranbeerkamlapure/Samjhao',
    demo: 'https://samjhao-five.vercel.app/',
  },
  {
    id: 'quora',
    title: 'Quora REST API',
    status: 'Source available',
    summary: 'An Express and EJS app for creating, editing and deleting posts. Posts live in memory and reset when the server restarts.',
    github: 'https://github.com/Ranbeerkamlapure/Quora-rest-app',
    demo: null,
  },
  {
    id: 'solace',
    title: 'Solace',
    status: 'Student project',
    summary: 'A mental wellness app for supportive conversations, mood check-ins and private journaling.',
    github: 'https://github.com/Ranbeerkamlapure/solace-mental-health-chatbot',
    demo: 'https://solace-mental-health-chatbot.vercel.app/',
  },
  {
    id: 'lost-found',
    title: 'Lost & Found Portal',
    status: 'Runs locally',
    summary: 'A campus portal for reporting lost or found items, browsing reports and removing resolved entries.',
    github: 'https://github.com/Ranbeerkamlapure/lost-found-portal',
    demo: null,
  },
]

export const education = [
  {
    title: 'B.Tech — Electronics and Computer Engineering',
    place: 'Walchand Institute of Technology, Solapur',
    meta: 'Expected May 2027 · CGPA 8.1 · Minor: Information Technology',
  },
  {
    title: 'Higher Secondary (XII)',
    place: 'Dayanand College of Arts and Science, Solapur',
    meta: 'Completed June 2023',
  },
]

export const achievements = [
  {
    title: 'Eclearnix National Hackathon — Finalist',
    year: '2025',
    detail:
      'Presented a strategic solution to improve student engagement.',
  },
]

export const certifications = [
  {
    title: 'AWS Academy Graduate — AWS Cloud Foundations',
    org: 'Amazon Web Services',
    when: '2025',
  },
  {
    title: 'Data Structures & Algorithms in Java',
    org: 'Apna College',
    when: 'January 2025',
  },
  {
    title: 'Soft Skills and Personality — Elite',
    org: 'NPTEL, IIT Kanpur',
    when: 'April 2025 · 8 weeks · 64% proctored',
  },
  {
    title: 'Robotics',
    org: 'NPTEL, IIT Kharagpur',
    when: 'July–September 2025',
  },
]

export const interests = [
  'I practise data structures and algorithms in Java, working through arrays, strings and problem-solving patterns on LeetCode and Striver’s A–Z sheet.',
  'I’m learning software engineering fundamentals by building CRUD features with Express and Mongoose. I use MVC, middleware, server-side validation and centralized error handling for asynchronous requests.',
  'I also work on making interfaces easier to use with React and EJS, and explore AI applications through Solace.',
]
