// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Amrit Raj',
  headline: 'I build web apps & automate the boring stuff.',
  intro:
    'Computer Science & Engineering graduate from Lovely Professional University, now a DevOps & Software Development Intern at Sarva Suvidhaen. I work across React, Node.js, Python and FastAPI, and I build web scrapers that automate data collection.',
  email: 'amrit.raj2716@gmail.com',
  github: 'https://github.com/amritraj2716',
  linkedin: 'https://www.linkedin.com/in/amrit-raj07',
  resume: '/resume.pdf',
}

export const about = [
  'I\'m a <strong>B.Tech Computer Science &amp; Engineering</strong> graduate from Lovely Professional University (2022 – 2026), originally from Patna, Bihar.',
  'Right now I\'m a <strong>DevOps &amp; Software Development Learning Intern</strong> at Sarva Suvidhaen Private Limited. I build <strong>Python + Selenium</strong> scrapers that automate government tender data collection, and I\'m learning deployment workflows.',
  'I\'ve built web projects in <strong>React.js</strong>, plus an <strong>IoT smart helmet</strong> that detects alcohol and accidents to keep riders safe. I\'ve solved 200+ DSA problems and I\'m currently learning <strong>Java, Spring Boot and Spring AI</strong>.',
  'Off the keyboard, I represented my university at the <strong>All India University Cricket Tournament</strong>.',
]

export const stats = [
  { value: '200+', label: 'DSA problems solved' },
  { value: '8', label: 'LeetCode & HackerRank badges' },
  { value: '7.06', label: 'CGPA at LPU' },
  { value: '5', label: 'Certifications' },
]

export const experience = [
  {
    role: 'DevOps & Software Development Learning Intern',
    company: 'Sarva Suvidhaen Private Limited',
    date: 'Nov 2026 – Present',
    current: true,
    points: [
      'Building and integrating web scrapers in Python and Selenium to automate government tender data collection.',
      'Using Git and GitHub for version control, branching, repository management and code collaboration.',
      'Documenting and testing APIs with Swagger UI.',
      'Setting up, debugging and deploying frontend and backend applications.',
      'Working with the development team on real-world projects and technical assignments.',
    ],
    tags: ['Python', 'Selenium', 'FastAPI', 'Swagger UI', 'Git', 'DevOps'],
  },
]

export const skills = [
  { title: '💻 Languages', items: ['C++', 'JavaScript', 'Python', 'HTML5', 'CSS3'] },
  { title: '⚙️ Frameworks', items: ['React.js', 'Node.js', 'Express.js', 'FastAPI'] },
  { title: '🗄️ Databases', items: ['MongoDB', 'PostgreSQL', 'SQLite'] },
  { title: '🛠️ Tools & Platforms', items: ['VS Code', 'Git', 'GitHub', 'Vercel', 'Selenium', 'Swagger UI'] },
  { title: '🧠 Other Skills', items: ['REST API Development', 'Web Scraping', 'Data Annotation', 'DSA', 'IoT'] },
  { title: '🤝 Soft Skills', items: ['Problem-Solving', 'Adaptability', 'Strategic Thinking', 'Team Collaboration'] },
]

export const projects = [
  {
    icon: '🪖',
    title: 'IoT-Based Smart Helmet',
    date: 'Sep 2025 – Nov 2026',
    points: [
      'Smart helmet that improves rider safety with live monitoring and accident detection.',
      'MQ-3 alcohol sensor checks for alcohol before the ride starts.',
      'IR sensor makes sure the helmet is worn before the vehicle can start.',
      'GPS/GSM modules send emergency alerts with location after an accident.',
    ],
    tags: ['IoT', 'MQ-3 Sensor', 'IR Sensor', 'GPS/GSM'],
  },
  {
    icon: '🍔',
    title: 'Food Delivery App',
    date: 'Feb – Mar 2025',
    points: [
      'Responsive, user-friendly food ordering app built with React.js.',
      'Interactive UI components for a smooth browsing and checkout flow.',
      'React Hooks and state management for performance.',
      'API integration for real-time menu updates and order tracking.',
    ],
    tags: ['React.js', 'Hooks', 'REST API', 'CSS'],
  },
]

export const education = [
  {
    school: 'Lovely Professional University (LPU)',
    meta: 'Aug 2022 – Jul 2026 · Phagwara, Punjab',
    detail: 'B.Tech, Computer Science & Engineering · CGPA 7.06',
  },
  {
    school: 'Lord Buddha Senior Secondary School',
    meta: '2020 – 2022 · Patna, Bihar',
    detail: 'Intermediate (Class 12) · 79%',
  },
  {
    school: 'Virtuous International K-12 School',
    meta: '2019 – 2020 · Patna, Bihar',
    detail: 'Matriculation (Class 10) · 66%',
  },
]

export const certifications = [
  { name: 'Complete Java & Spring Boot with Spring AI, RAG & AI Agents · Udemy', date: 'In progress' },
  { name: 'Introduction to Git and GitHub · Coursera', date: 'Sep 2025' },
  { name: 'Agile Project Management · Coursera', date: 'Sep 2025' },
  { name: 'The Bits and Bytes of Computer Networking · Coursera', date: 'Feb 2024' },
  { name: 'Data Structures & Algorithms · Cipher School', date: 'Jan 2024' },
]

export const achievements = [
  { name: '200+ coding problems solved; 3 LeetCode & 5 HackerRank badges', date: 'Apr 2025' },
  { name: 'Represented LPU at the All India University Cricket Tournament, LNCT Bhopal', date: 'May 2025' },
]
