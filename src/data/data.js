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
  avatarAlt: 'Divy wearing white headphones, seated behind a silver laptop',
  welcomeHref: '/about',
  touchPrompt: 'Tap to wave',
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
  subtitle:
    'A production-tested MERN stack paired with real-time tooling, cloud storage, and applied AI integration.',
  categories: [
    {
      name: 'Frontend',
      summary:
        'Built reusable React component systems across 7+ role-based dashboards on XOTO.ae and 13+ responsive pages for Vani Voice.',
      items: [
        { name: 'React.js', level: 'Production' },
        { name: 'Next.js', level: 'Production' },
        { name: 'Redux', level: 'Production' },
        { name: 'JavaScript (ES6+)', level: 'Production' },
        { name: 'Tailwind CSS', level: 'Production' },
        { name: 'Ant Design', level: 'Production' },
        { name: 'HTML5 & CSS3', level: 'Production' },
      ],
    },
    {
      name: 'Backend & APIs',
      summary:
        'Designed 45+ RESTful endpoints on XOTO and integrated 25+ endpoints on Vani, secured with JWT authentication, RBAC, and cron jobs.',
      items: [
        { name: 'Node.js', level: 'Production' },
        { name: 'Express.js', level: 'Production' },
        { name: 'Nest.js', level: 'Familiar' },
        { name: 'REST APIs', level: 'Production' },
        { name: 'JWT Authentication', level: 'Production' },
        { name: 'RBAC & Middleware', level: 'Production' },
        { name: 'Cron Jobs', level: 'Production' },
      ],
    },
    {
      name: 'Data',
      summary:
        'Modeled schemas and optimized MongoDB queries to cut API response times and support complex property and lead workflows.',
      items: [
        { name: 'MongoDB', level: 'Production' },
        { name: 'Mongoose', level: 'Production' },
        { name: 'Schema Design', level: 'Production' },
        { name: 'Query Optimization', level: 'Production' },
        { name: 'SQL', level: 'Foundational' },
      ],
    },
    {
      name: 'Real-time & Cloud',
      summary:
        'Implemented Socket.IO live updates for 15+ business events and AWS S3 media pipelines on XOTO.ae, deployed on Vercel.',
      items: [
        { name: 'Socket.IO', level: 'Production' },
        { name: 'WebSockets', level: 'Production' },
        { name: 'AWS S3', level: 'Production' },
        { name: 'Vercel', level: 'Production' },
      ],
    },
    {
      name: 'AI',
      summary:
        'Shipped an applied image-generation workflow on XOTO.ae; actively exploring LLM application patterns.',
      items: [
        { name: 'Image-Generation API (XOTO.ae)', level: 'Applied' },
        { name: 'OpenAI APIs', level: 'Exploring' },
        { name: 'LLMs & Prompting', level: 'Exploring' },
        { name: 'Embeddings', level: 'Exploring' },
        { name: 'Vector Search', level: 'Exploring' },
        { name: 'RAG', level: 'Exploring' },
      ],
    },
    {
      name: 'Tools',
      summary:
        'Daily workflow around Git/GitHub collaboration, Postman endpoint verification, and full-stack request debugging.',
      items: [
        { name: 'Git', level: 'Production' },
        { name: 'GitHub', level: 'Production' },
        { name: 'Postman', level: 'Production' },
        { name: 'Debugging', level: 'Production' },
      ],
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
      summary: 'MERN Stack · Real-estate SaaS (XOTO.ae)',
      bullets: [
        'Engineered XOTO.ae, a production real-estate SaaS platform with 7+ role-based dashboards, property listings, and lead-tracking features.',
        'Designed 45+ RESTful API endpoints with Node.js, Express.js, and MongoDB, secured with JWT authentication and role-based access control (RBAC).',
        'Implemented Socket.IO real-time updates and cron-based notifications for 15+ business events.',
        'Incorporated AWS S3 for media uploads, built reusable React.js components, and connected an image-generation API for AI interior design previews.',
      ],
    },
    {
      company: 'Global IT Providers',
      role: 'MERN Stack Developer',
      dates: 'Mar 2025 – Sep 2025',
      summary: 'MERN Stack Intern · Web Applications & APIs',
      bullets: [
        'Built full-stack MERN applications with 15+ RESTful APIs, JWT authentication, and role-based authorization.',
        'Improved API response times by optimizing MongoDB queries and schema design.',
        'Crafted responsive React.js interfaces connected to backend REST APIs.',
      ],
    },
    {
      company: 'Seldom India',
      role: 'Web Designer Trainee',
      dates: 'May 2023 – Jul 2023',
      summary: 'Frontend · Responsive Client Websites',
      bullets: [
        'Produced responsive client websites using HTML5, CSS3, and JavaScript.',
        'Delivered UI/UX layout improvements for cleaner cross-device browsing.',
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
    { label: 'Call +91 70730 91731', href: 'tel:+917073091731', external: false },
    { label: 'GitHub', href: 'https://github.com/divydadhich', external: true },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/divydadhich', external: true },
    { label: 'Résumé (PDF)', href: '/Divy.Dadhich_Dev.pdf', download: 'Divy.Dadhich_Dev.pdf', external: false },
  ],
};

export const projects = [
  {
    id: 'featured',
    name: 'XOTO',
    accent: '.ae',
    category: 'Real-estate SaaS',
    description:
      'Delivered 15 end-to-end features across XOTO Grid and XOTO Vault, including property listings and lead management for a platform with 7+ role-based dashboards. Combined 25+ REST endpoints with Socket.IO real-time updates, AWS S3 uploads, and an AI interior design workflow that turns an uploaded room photo into a generated design.',
    highlights: [
      '7+ role-based dashboards across XOTO Grid and XOTO Vault',
      '15 end-to-end features including listings, leads, and real-time events',
      'Room-photo upload connected to an AI image-generation preview flow',
    ],
    stack: 'React.js · Node.js · Express.js · MongoDB · Socket.IO · AWS S3',
    href: 'https://xoto.ae/',
    action: 'Visit live project ↗',
    color: 'bg-[#f4e4eb]',
  },
  {
    id: 'vani',
    name: 'Vani',
    accent: ' Voice',
    category: 'Voice chat application',
    description:
      'Developed and deployed 13+ responsive React.js pages to production, integrating 25+ REST API endpoints for user interactions and data handling while coordinating closely with the Flutter team for seamless mobile integration.',
    highlights: [
      '13+ responsive React.js screens deployed to production',
      '25+ REST API endpoints wired for live user interactions',
      'Cross-team API alignment with the Flutter mobile engineering team',
    ],
    stack: 'React.js · Node.js · Express.js · REST APIs',
    href: 'https://play.google.com/store/apps/details?id=com.anantam.vanivoice',
    action: 'View on Google Play ↗',
    color: 'bg-[#ebe3ea]',
  },
];

export const education = [
  {
    id: 'btech',
    date: '2025',
    grade: 'CGPA 8.0',
    title: 'B.Tech in Computer Science',
    institution: 'Sobhasaria Group of Institutions, Sikar',
    summary:
      'Four-year undergraduate engineering degree focused on computer science fundamentals, data structures, databases, and full-stack software development.',
    highlights: [
      'Graduated in 2025 with an 8.0 CGPA',
      'Applied coursework in DBMS, web technologies, and software engineering to MERN production projects',
    ],
  },
  {
    id: 'higher-secondary',
    date: '2020 – 2021',
    grade: '90%',
    title: 'Higher Secondary · PCM',
    institution: 'Navjeevan Shikshan Sansthan, Sikar',
    summary:
      'Completed senior secondary education (RBSE) in Physics, Chemistry, and Mathematics with a 90% aggregate.',
    highlights: [
      'RBSE Board · Physics, Chemistry, and Mathematics',
      '90.00% overall score',
    ],
  },
  {
    id: 'secondary',
    date: '2018 – 2019',
    grade: '76%',
    title: 'Secondary Education',
    institution: 'Shri Harshnath Shikshan Sansthan, Sikar',
    summary:
      'Completed secondary school education (RBSE) with a strong foundation in mathematics and science.',
    highlights: [
      'RBSE Board · Secondary School Certificate',
      '76.00% overall score',
    ],
  },
];

export const certifications = [
  {
    id: 'mern-cert',
    type: 'Certification',
    title: 'Full Stack Web Development (MERN)',
    issuer: 'Global IT Providers',
    date: 'Sep 2025',
    detail:
      'Completed full-stack MERN training covering React.js, Node.js, Express.js, MongoDB, JWT authentication, and RESTful API architecture.',
  },
  {
    id: 'web-design-cert',
    type: 'Certification',
    title: 'Web Designing',
    issuer: 'Seldom India',
    date: 'May 2023',
    detail:
      'Certified in responsive web design, semantic HTML5, modern CSS3 layouts, and interactive JavaScript UI development.',
  },
  {
    id: 'python-workshop',
    type: 'Workshop',
    title: 'Python Fundamentals',
    issuer: 'CETPA Infotech Pvt. Ltd.',
    date: 'January 2023',
    detail:
      'Hands-on workshop focused on Python syntax, control flow, data structures, and problem-solving fundamentals.',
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
      title: 'Role-based dashboards that stay clear',
      description:
        'On XOTO.ae, 7+ user roles across XOTO Grid and Vault shared the same platform for different tasks. I built modular React dashboards so agents, developers, and customers each reached the listings, leads, and actions relevant to them.',
    },
    {
      title: 'Reliable APIs from backend to mobile',
      description:
        'I designed 45+ REST endpoints with JWT authentication and RBAC on XOTO, and wired 25+ endpoints across 13+ React screens on Vani Voice while aligning contracts with the Flutter mobile team and verifying requests in Postman.',
    },
    {
      title: 'Usable AI interior design workflows',
      description:
        'For XOTO’s interior design tool, I connected a room-photo upload pipeline to an image-generation API and built the React interface so users can upload a space and preview generated designs without friction.',
    },
  ],
  aiInterests:
    'Alongside production work, I am exploring OpenAI APIs, large language models, prompt engineering, embeddings, vector search, and retrieval-augmented generation (RAG).',
};
