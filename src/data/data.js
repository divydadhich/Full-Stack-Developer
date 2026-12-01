export const portfolioNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/work' },
  { label: 'Skills', href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Education', href: '/education' },
  { label: 'Contact', href: '/contact' },
];
export const hero = {
  firstName: 'Divy',
  surname: 'Dadhich',
  role: 'Full-Stack Developer',
  fallbackImage: '/divy-dadhich-portrait.jpg',
  avatarAlt: 'Divy wearing white headphones, seated behind a silver laptop',
  welcomeHref: '#about',
  navigation: [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
  poses: {
    idle_front: {
      image: '/avatar/idle.png',
      message: 'Move cursor to call me',
    },
    look_left: {
      image: '/avatar/look-left.png',
      message: 'Anyone here on the left?',
    },
    look_right: {
      image: '/avatar/look-right.png',
      message: 'Someone exploring the right?',
    },
    caught: {
      image: '/avatar/caught.png',
      message: 'Hey, caught you!',
    },
    wave: {
      image: '/avatar/wave.png',
      message: 'Hello and welcome',
    },
  },
};

export const skills = {
  title: 'Skills',
  categories: [
    {
      name: 'Frontend',
      items: ['React.js', 'Redux', 'JavaScript', 'Tailwind CSS', 'Ant Design'],
    },
    {
      name: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs', 'JWT authentication', 'Middleware'],
    },
    {
      name: 'Database',
      items: ['MongoDB', 'Mongoose', 'SQL', 'Schema design'],
    },
    {
      name: 'Real-time and Cloud',
      items: ['Socket.IO', 'WebSockets', 'AWS S3', 'Vercel'],
    },
    {
      name: 'Tools',
      items: ['Git', 'GitHub', 'Postman'],
    },
  ],
};

export const experience = {
  title: 'Experience',
  roles: [
    {
      company: 'Kotibox Global Technologies',
      role: 'Full Stack Developer',
      dates: 'Nov 2025 – Oct 2026',
      bullets: [
        'Built property listing and lead-tracking features across XOTO’s role-based dashboards.',
        'Developed REST APIs with Node.js and Express, using JWT authentication and role-based authorization.',
        'Integrated Socket.IO for live updates and AWS S3 for media uploads.',
        'Connected an image-generation API to a React interface for previewing interior designs from room photos.',
      ],
    },
    {
      company: 'Global IT Providers',
      role: 'MERN Stack Developer',
      dates: 'Mar 2025 – Sep 2025',
      bullets: [
        'Built responsive React interfaces and connected them to Express APIs.',
        'Implemented JWT authentication and role-based authorization in MERN applications.',
        'Improved API response times by optimizing MongoDB queries and schema design.',
      ],
    },
  ],
};

export const profile = {
  aboutTitle: 'About me',
  statement: 'I turn complex problems into products that feel simple.',
  about:
    'I’m a Full-Stack Developer with 1+ year of hands-on experience building production-ready web applications. My work spans thoughtful React interfaces, reliable Node.js and Express APIs, and scalable MongoDB data models.\n\nI enjoy taking ownership from requirement gathering and system design to development, testing and deployment. I’m especially interested in creating role-based SaaS platforms where every interaction feels clear, fast and purposeful.',
  projectsTitle: 'Selected projects',
  educationTitle: 'Education',
  contactTitle: 'Contact',
  email: 'divydadhich1234@gmail.com',
  availability:
    'Open to Full Stack, MERN and React developer roles worldwide, including remote, hybrid and on-site work.',
  contactLinks: [
    { label: 'Call +91 70730 91731', href: 'tel:+917073091731' },
    { label: 'GitHub ↗', href: 'https://github.com/divydadhich' },
    { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/divydadhich' },
    { label: 'Résumé ↓', href: '/Divy_MERN_Dev_Resume.pdf', download: true },
    { label: 'Back to top ↑', href: '#top' },
  ],
};

export const projects = [
  {
    id: 'featured',
    name: 'XOTO',
    accent: '.ae',
    category: 'Real-estate SaaS',
    description:
      'I built 15 features across XOTO Grid and Vault, including property listings and lead management for a platform with 7+ role-based dashboards. I also integrated an AI interior design workflow that turns an uploaded room photo into a generated design.',
    stack: 'React · Express · MongoDB · Socket.IO · AWS S3',
    href: 'https://xoto.ae/',
    action: 'Visit live project ↗',
    color: 'bg-[#c4cdb6]',
  },
  {
    id: 'vani',
    name: 'Vani',
    accent: ' Voice',
    category: 'Voice chat application',
    description:
      'I shipped 13+ responsive React pages, integrated 25+ REST endpoints and coordinated with the Flutter team on mobile integration.',
    stack: 'React · Node.js · Express · REST APIs',
    href: 'https://play.google.com/store/apps/details?id=com.anantam.vanivoice',
    action: 'View on Google Play ↗',
    color: 'bg-[#ddd1bd]',
  },
];

export const education = [
  {
    date: '2025 · CGPA 8.0',
    title: 'B.Tech in Computer Science',
    detail: 'Sobhasaria Group of Institutions, Sikar',
  },
  {
    date: '2020 – 2021 · 90%',
    title: 'Higher Secondary · PCM',
    detail: 'Navjeevan Shikshan Sansthan, Sikar',
  },
  {
    date: '2018 – 2019 · 76%',
    title: 'Secondary education',
    detail: 'Shri Harshnath Shikshan Sansthan, Sikar',
  },
  {
    date: 'January 2023',
    title: 'Python workshop',
    detail: 'CETPA Infotech Pvt. Ltd. · Python fundamentals',
  },
  {
    title: 'Certifications',
    detail:
      'Full Stack Web Development (MERN) · Global IT Providers, 2025\nWeb Designing · Seldom India, 2023',
  },
];
export const aboutDetails = {
  availability: 'Open to remote and worldwide opportunities',
  role: 'Full Stack MERN Developer',
  headline: 'From the first database schema to the final interface.',
  introduction:
    'I build web applications with React, Node.js, Express, and MongoDB. I enjoy owning a feature across the stack: deciding how its data is stored, building the API, and making the interface clear for the person using it.',
  approach: [
    {
      title: 'Design for the person using it',
      description:
        'On XOTO, agents, developers, and customers used the same platform for different tasks. I built role-specific dashboards so each user could reach the listings, leads, and actions relevant to them.',
    },
    {
      title: 'Connect the interface to real data',
      description:
        'My backend work includes REST API design, JWT authentication, role-based access, MongoDB queries, and AWS S3 uploads. I use Postman to test requests and trace issues between the frontend and backend.',
    },
    {
      title: 'Make AI features usable',
      description:
        'For XOTO’s interior design tool, I connected a room-photo upload to an image-generation API and built the React flow for viewing the result.',
    },
  ],
  aiInterests:
    'I’m also exploring OpenAI APIs, large language models, prompt engineering, embeddings, vector search, and retrieval-augmented generation.',
};