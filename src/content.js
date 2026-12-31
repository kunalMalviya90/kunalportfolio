export const email = 'malviyakunal90@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/kunalmalviya07/'

export const roles = [
  { company: '2xCabs', title: 'Software Development Engineer', period: 'Jun 2026 – Present', location: 'Bengaluru', points: [
    'Own MERN features from design and development through production release.',
    'Build secure REST APIs with validation, database schemas, and optimized queries.',
    'Develop reusable React components and work with product and engineering on releases and bug fixes.',
  ] },
  { company: '2xCabs', title: 'SDE Intern', period: 'Jan – Jun 2026', location: 'Bengaluru', points: [
    'Built full-stack modules and backend integrations for the 2xCabs platform.',
    'Defined schemas and validated incoming data for backend integrations.', 'Investigated bugs across the UI and API, then helped deploy the fixes.',
  ] },
  { company: 'Surprise Gift', title: 'Personal Project', period: 'Between internships', location: 'E-commerce marketplace', points: [
    'Built a gift marketplace that brings buyers and sellers together on one website.',
    'Created a shopping flow where buyers can browse gifts, choose an item, and place an order directly on the site.',
    'Built the seller side of the marketplace so sellers can list gifts for buyers to discover and order.',
  ] },
  { company: 'Indore Municipal Corporation', title: 'IT Intern', period: 'Jul – Sep 2024', location: 'Indore', points: [
    'Built a MERN portal to streamline employee complaint registration and resolution.',
    'Supported IT troubleshooting and system maintenance, and worked with teams to gather requirements.',
  ] },
]

export const skills = [
  {
    title: 'Frontend',
    items: [
      { name: 'Responsive layouts', icon: 'M2 4h16v12H2zM7 20h6m4-10h5v11h-5z' },
      { name: 'Reusable components', icon: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3z' },
      { name: 'React.js', logo: 'react' },
      { name: 'Next.js', logo: 'nextjs' },
      { name: 'JavaScript', logo: 'javascript' },
    ],
  },
  {
    title: 'Backend & architecture',
    items: [
      { name: 'Node.js', logo: 'nodejs' },
      { name: 'Express.js', logo: 'express' },
      { name: 'Java', logo: 'java' },
      { name: 'Spring Boot', logo: 'spring' },
      { name: 'Request validation', icon: 'M4 4h13v16H4zM8 12l3 3 9-9' },
      { name: 'Role-based access', icon: 'M3 10l9-7 9 7v10H3zM10 20v-6h4v6' },
      { name: 'REST APIs', icon: 'M8 6 2 12l6 6m8-12 6 6-6 6m-2-14-4 16' },
      { name: 'JWT authentication', logo: 'jwt' },
      { name: 'Microservices', icon: 'M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6zM12 8v4M5 16v-4h14v4' },
      { name: 'Scalable systems', icon: 'M4 20v-5m5 5V9m5 11v-8m5 8V4m-6 4 6-4 2 4' },
    ],
  },
  {
    title: 'Databases & querying',
    items: [
      { name: 'Schema design', icon: 'M2 3h8v6H2zM14 15h8v6h-8zM6 9v9h8' },
      { name: 'Query optimization', icon: 'M3 18l6-7 4 3 7-10m-6 0h6v6' },
      { name: 'MongoDB', logo: 'mongodb' },
      { name: 'MySQL', logo: 'mysql' },
      { name: 'SQL', icon: 'M4 6c0-4 16-4 16 0S4 10 4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0' },
    ],
  },
  {
    title: 'Tools & cloud',
    items: [
      { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' },
      { name: 'GitHub Copilot', logo: 'githubcopilot' },
      { name: 'AWS', logo: 'amazonwebservices' },
      { name: 'Azure', logo: 'azure' },
      { name: 'Gradle', logo: 'gradle' },
    ],
  },
  {
    title: 'Engineering practices',
    items: [
      { name: 'Data structures', icon: 'M3 3h7v5H3zM14 16h7v5h-7zM6 8v10h8' },
      { name: 'Algorithm analysis', icon: 'M3 3v18h18M6 16l4-6 4 2 6-7' },
      { name: 'Debugging', icon: 'm9 4 2 2h2l2-2M7 10h10v6a5 5 0 0 1-10 0zM9 10a3 3 0 1 1 6 0M12 12v8M3 9l4 2m10 0 4-2M3 15h4m10 0h4M4 21l4-3m8 0 4 3' },
      { name: 'Unit testing', icon: 'M7 3h10m-8 0v6l-5 8a3 3 0 0 0 3 4h10a3 3 0 0 0 3-4l-5-8V3M7 15h10m-7 3 2 2 3-4' },
      { name: 'Regression testing', icon: 'M20 9a8 8 0 0 0-14-3L3 9m0-5v5h5m-4 6a8 8 0 0 0 14 3l3-3m0 5v-5h-5m-7-2 2 2 4-4' },
      { name: 'Production releases', icon: 'M8 16c1-6 5-10 12-12-1 7-5 11-11 12zm1-5H5l-2 4h5m5 0v4l-4 2v-5m-1 2-4 4m13-13h.01' },
    ],
  },
]

export const projects = [
  {
    name: 'Margdarshi', kind: 'AI guidance', style: 'margdarshi',
    description: 'A multilingual chat app where people can ask about an everyday dilemma and explore guidance drawn from the Bhagavad Gita.',
    points: ['Built the question-and-answer flow across a responsive React chat screen and an Express API that handles guidance requests.', 'Kept sign-up and login separate from the chat experience, using JWTs and protected routes to restrict access.', 'Added multilingual support so users can ask for guidance in their preferred language.'],
    tags: ['MERN', 'AI', 'JWT'],
  },
  {
    name: 'Employee Complaint Portal', kind: 'Internal operations', style: 'portal',
    description: 'An internal tool that lets municipal employees report an issue and follow it from registration through resolution.',
    points: ['Worked with municipal teams to understand how employees report issues and what they need to see after submission.', 'Connected the reporting interface to REST endpoints and MongoDB so each complaint has a status employees can track.', 'Used role-based access to distinguish employees reporting an issue from staff handling its resolution.'],
    tags: ['React', 'Express', 'MongoDB'],
  },
  { name: 'OnlineRoomWala', kind: 'Housing search', description: 'Renters can search properties, inspect listing details and save a shortlist. Owners can publish a property and update their listings as availability changes.' },
  { name: 'Smart Inventory Management System', kind: 'Inventory operations', description: 'A full-stack project focused on stock records, connecting the inventory interface to the backend that manages item data.' },
]
