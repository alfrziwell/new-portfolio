// Portfolio Data File
// Centralized content for projects, services, technologies, designs, and FAQs

// Projects I’ve Created for My Clients
import RmpJayaLestari from "../assets/projects/publish-project/rmp-jaya-lestari/1.png";
import PtWisangUtamaMandiri from "../assets/projects/publish-project/company-profile-wisang/1.png";
import MekarBudaya from "../assets/projects/publish-project/mekarbud/1.png";
import Mulyajaya from "../assets/projects/publish-project/mulya/1.png";
import TaxonomySSO from '../assets/projects/publish-project/taxonomy-sso/1.png';
import TaxonomyCompany from '../assets/projects/publish-project/taxonomy-company/1.png';
import TaxonomyNews from '../assets/projects/publish-project/taxonomy-news/1.png';
import TaxonomyEducation from '../assets/projects/publish-project/taxonomy-education/1.png';

// Academic & Personal Projects
import PelukBumi from '../assets/projects/publish-project/peluk-bumi/1.png';
import SoundOfIWU from '../assets/projects/publish-project/sound-of-iwu/1.png';
import P3KD from '../assets/projects/publish-project/p3kd/6-1.png';
import Ifik from '../assets/projects/publish-project/ifik/2-1.png';

export const technologies = [
  // Web Development
  'HTML',
  'CSS',
  'JavaScript',
  'PHP',
  'React.js',
  'CodeIgniter',
  'Laravel',
  'Tailwind CSS',
  'REST API',

  // Mobile Development
  'Dart',
  'Flutter',

  // Blockchain
  'Blockchain',
  'Solidity',
  'Ethereum',
  'Hyperledger Fabric',
  'Hyperledger Caliper',
  'Hardhat',
  'Remix IDE',
  'MetaMask',

  // Database
  'MySQL',
  'PostgreSQL',

  // Programming Languages
  'Java',
  'C++',
  'C',

  // Tools
  'Git',
  'GitHub',
  'Linux'
];

export const services = [
  {
    id: 'frontend',
    title: 'Front-End Dev',
    iconType: 'code',
    description: 'Bringing designs to life with clean, efficient, and optimized code. I build responsive, interactive, and user-friendly web applications using the latest front-end technologies like React.'
  },
  {
    id: 'backend',
    title: 'Back-End Dev',
    iconType: 'server',
    description: 'I develop robust server-side applications that power dynamic and data-driven websites. From API creation to database management, I ensure your web apps run smoothly and efficiently.'
  },
  {
    id: 'perf',
    title: 'Performance Optimization',
    iconType: 'zap',
    description: 'Slow websites lose visitors! I enhance website performance with code optimization, caching strategies, and SEO improvements, ensuring fast load times and a smooth user experience.'
  }
];

export const clientProjects = [
  {
    id: 'rmp-jaya-lestari',
    name: 'RMP Jaya Lestari',
    subtitle: 'Full-Stack Web Application',
    category: 'Full-Stack Web Application',
    client: 'RMP Jaya Lestari',
    duration: '1 Week',
    role: 'Full-Stack Developer',
    description: 'Developed a company profile and registration system for RMP Jaya Lestari. The platform integrates WhatsApp notifications using Fontee, automatically sending alerts to the admin for every new registration, enabling faster response and efficient communication management.',
    overview: 'Developed a company profile and registration system for RMP Jaya Lestari. The platform integrates WhatsApp notifications using Fontee, automatically sending alerts to the admin for every new registration, enabling faster response and efficient communication management.',
    image: RmpJayaLestari,
    tags: ['React JS', 'Tailwind CSS', 'Framer Motion', 'Laravel', 'MySQL', 'Fontee API', 'RESTful API'],
    features: [
      'User-friendly company profile with detailed service information and contact details',
      'Online registration system for heavy equipment services and rentals',
      'Automatic WhatsApp notifications to admin for every new registration via Fontee',
      'Responsive design with 99+ Lighthouse performance score',
    ],
    results: [
      'Streamlined the inquiry and ordering process for heavy equipment services',
      'Reduced response time to customer inquiries by integrating WhatsApp notifications',
      'Improved customer satisfaction through a more efficient and user-friendly registration system'
    ],
    demoUrl: 'https://rmpjayalestari.com/',
    githubUrl: '#'
  },
  {
    id: 'pt-wisang-utama-mandiri',
    name: 'PT. Wisang Utama Mandiri',
    subtitle: 'Company Profile',
    category: 'Company Profile',
    client: 'PT. Wisang Utama Mandiri',
    duration: '1 Week',
    role: 'Full-Stack Developer',
    description: 'Developed a corporate website for PT Wisang Utama Mandiri, a mechanical and electrical engineering company. The platform includes a dynamic admin dashboard that enables content management for the company profile, services, and project portfolio, ensuring easy updates and efficient digital presence management.',
    overview: 'Developed a corporate website for PT Wisang Utama Mandiri, a mechanical and electrical engineering company. The platform includes a dynamic admin dashboard that enables content management for the company profile, services, and project portfolio, ensuring easy updates and efficient digital presence management.',
    image: PtWisangUtamaMandiri,
    tags: ['Laravel', 'MySQL', 'Tailwind CSS', 'JQuery', 'Auth Sanctum', 'Framer Motion'],
    features: [
      'Modern corporate website design with smooth scrolling and animations',
      'Admin panel for easy management of company profile and services',
      'Responsive design that works seamlessly on all devices',
      'Interactive elements and animations for a premium user experience',
    ],
    results: [
      'Successfully launched the company website with an intera ctive admin panel',
      'Improved digital presence and brand visibility',
      'Streamlined content management process for the company'
    ],
    demoUrl: 'https://ptwisangutamamandiri.com',
    githubUrl: '#'
  },
  {
    id: 'mekarbudaya',
    name: 'Mekar Budaya',
    subtitle: 'Company Profile',
    category: 'Company Profile',
    client: 'Mekar Budaya',
    duration: '1 Week',
    role: 'Full Stack Developer',
    description: 'Developed a website for Mekar Budaya, a cultural and arts community organization. The website functions to introduce Mekar Budaya’s mission, showcase cultural events and activities, and serve as an information and update hub for members and supporters.',
    overview: 'Developed a website for Mekar Budaya, a cultural and arts community organization. The website functions to introduce Mekar Budaya’s mission, showcase cultural events and activities, and serve as an information and update hub for members and supporters.',
    image: MekarBudaya,
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'RESTful API', 'Laravel', 'MySQL', 'JWT Auth'],
    features: [
      'Showcase cultural events and activities',
      'Event registration and ticketing',
      'Secure integrated payment gateway via Stripe API',
      'Instant email confirmation with digital QR code entry pass',
      'Live webcast embeds for virtual attendees'
    ],
    results: [
      'Successfully launched the Mekar Budaya website with an intera ctive admin panel',
      'Improved digital presence and brand visibility',
      'Streamlined content management process for the company'
    ],
    demoUrl: 'https://www.mulyajayanetworkgroup.com/',
    githubUrl: '#'
  },
  {
    id: 'mulyajaya',
    name: 'PT. Mulyajaya',
    subtitle: 'Company Profile',
    category: 'Company Profile',
    client: 'PT. Mulyajaya',
    duration: '1 Week',
    role: 'Full Stack Developer',
    description: 'Built the website for Mulya Jaya Network Group, a corporate/business group. The site serves to introduce the company profile, services, and contact information for clients and partners.',
    overview: 'Built the website for Mulya Jaya Network Group, a corporate/business group. The site serves to introduce the company profile, services, and contact information for clients and partners.',
    image: Mulyajaya,
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'RESTful API', 'Laravel', 'MySQL', 'JWT Auth'],
    features: [
      'Showcase company profile and services',
      'Company profile and services'
    ],
    results: [
      'Successfully launched the PT. Mulyajaya website with an intera ctive admin panel',
      'Improved digital presence and brand visibility',
      'Streamlined content management process for the company'
    ],
    demoUrl: 'https://www.mulyajayanetworkgroup.com/',
    githubUrl: '#'
  },
  {
    id: 'taxonomy-sso',
    name: 'SSO LOGIN - All Taxonomy Platform',
    subtitle: 'Academic & Personal Projects',
    category: 'Academic & Personal Projects',
    client: 'Taxonomy',
    duration: '2 Week',
    role: 'Full Stack Developer',
    description: 'Developed the SSO portal for Taxonomy.id enabling unified authentication for multiple sub-domains and services (e.g. website, news, education) under the Taxonomy.id ecosystem, ensuring seamless login and access across all related platforms.',
    overview: 'Developed the SSO portal for Taxonomy.id enabling unified authentication for multiple sub-domains and services (e.g. website, news, education) under the Taxonomy.id ecosystem, ensuring seamless login and access across all related platforms.',
    image: TaxonomySSO,
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'RESTful API', 'Laravel', 'MySQL', 'JWT Auth', 'SSO'],
    features: [
      'Unified authentication for multiple sub-domains and services',
      'Seamless login and access across all related platforms',
      'Role-based access control',
      'Secure session management',
      'Password reset and account recovery'
    ],
    results: [
      'Streamlined authentication for Taxonomy.id services',
      'Improved user experience through unified login',
      'Enhanced security with role-based access control'
    ],
    demoUrl: 'http://sso.taxonomy.id',
    githubUrl: '#'
  },
  {
    id: 'taxonomy-company',
    name: 'Taxonomy Company Profile',
    subtitle: 'Company Profile',
    category: 'Company Profile',
    client: 'Taxonomy',
    duration: '2 Week',
    role: 'Full Stack Developer',
    description: 'Built a web platform for Taxonomy.id, an Indonesian education hub on taxes and investment. The site offers learning resources, guides, and information for users interested in finance and taxation.',
    overview: 'Built a web platform for Taxonomy.id, an Indonesian education hub on taxes and investment. The site offers learning resources, guides, and information for users interested in finance and taxation.',
    image: TaxonomyCompany,
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'RESTful API', 'Laravel', 'MySQL', 'JWT Auth'],
    features: [
      'Landing page showcasing Taxonomy.id’s mission, vision, and services',
      'Detailed information about tax and investment courses and programs',
      'Blog and resource center with articles and guides',
      'Integrated payment gateway for course enrollment'
    ],
    results: [
      'Successfully launched the Taxonomy Company Profile website with an intera ctive admin panel',
      'Improved digital presence and brand visibility',
      'Streamlined content management process for the company'
    ],
    demoUrl: 'https://taxonomy.id',
    githubUrl: '#'
  },
  {
    id: 'taxonomy-news',
    name: 'Taxonomy News Platform',
    subtitle: 'Company Profile',
    category: 'Company Profile',
    client: 'Taxonomy',
    duration: '2 Week',
    role: 'Full Stack Developer',
    description: 'Created a news portal under Taxonomy.id, designed to deliver up-to-date content about taxation, finance, and investment. Acts as a news & update center for site’s audience.',
    overview: 'Created a news portal under Taxonomy.id, designed to deliver up-to-date content about taxation, finance, and investment. Acts as a news & update center for site’s audience.',
    image: TaxonomyNews,
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'RESTful API', 'Laravel', 'MySQL', 'JWT Auth'],
    features: [
      'Showcase news and updates about taxation, finance, and investment',
      'User can register, login, and manage their profile',
      'User can comment on articles',
      'Admin can manage articles, categories, tags, and users'
    ],
    results: [
      'Successfully launched the Taxonomy News Platform website with an intera ctive admin panel',
      'Improved digital presence and brand visibility',
      'Streamlined content management process for the company'
    ],
    demoUrl: 'https://news.taxonomy.id',
    githubUrl: '#'
  },
  {
    id: 'taxonomy-education',
    name: 'Taxonomy Education Platform',
    subtitle: 'Company Profile',
    category: 'Company Profile',
    client: 'Taxonomy',
    duration: '2 Week',
    role: 'Full Stack Developer',
    description: 'Developed an educational sub-site for Taxonomy.id, focused on learning materials and educational articles about tax, investment, and financial literacy. A resource hub for learners and investors.',
    overview: 'Developed an educational sub-site for Taxonomy.id, focused on learning materials and educational articles about tax, investment, and financial literacy. A resource hub for learners and investors.',
    image: TaxonomyEducation,
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'RESTful API', 'Laravel', 'MySQL', 'JWT Auth'],
    features: [
      'Showcase learning materials and educational articles about tax, investment, and financial literacy',
      'User can register, login, and manage their profile',
      'User can comment on articles',
      'Admin can manage articles, categories, tags, and users'
    ],
    results: [
      'Successfully launched the Taxonomy Education Platform website with an intera ctive admin panel',
      'Improved digital presence and brand visibility',
      'Streamlined content management process for the company'
    ],
    demoUrl: 'https://education.taxonomy.id',
    githubUrl: '#'
  },
];

export const personalProjects = [
  {
    id: 1,
    title: 'Peluk Bumi',
    name: 'Peluk Bumi',
    subtitle: 'Company Profile',
    category: 'Company Profile',
    client: 'Peluk Bumi',
    duration: '4 Month',
    role: 'Back End Developer',
    image: PelukBumi,
    description: 'Developed a website for Peluk Bumi, an environmental organization focused on reforestation and conservation. The site presents Peluk Bumi mission, environmental initiatives, and facilitates membership engagement and impact reporting.',
    overview: 'Developed a website for Peluk Bumi, an environmental organization focused on reforestation and conservation. The site presents Peluk Bumi mission, environmental initiatives, and facilitates membership engagement and impact reporting.',
    tags: ['React JS', 'Tailwind CSS', 'Framer Motion', 'Rest API', 'Laravel', 'MySQL', 'JWT Auth', 'Sepolia', 'Metamask', 'Smart Contract', 'Ethers.js'],
    features: [
      'Showcase Peluk Bumi mission, environmental initiatives, and impact reporting',
      'User can register, login, and manage their profile',
      'User can comment on articles',
      'Admin can manage articles, categories, tags, and users'
    ],
    results: [
      'Reduced checkout drop-off rate by 28%',
      'Streamlined payment time down to 30 seconds',
      'High resolution dark glassmorphism design presentation'
    ],
    demoUrl: 'https://3treesify.netlify.app'
  },
  {
    id: 2,
    title: 'Sound Of IWU',
    name: 'Sound Of IWU',
    subtitle: 'Company Profile',
    category: 'Company Profile',
    client: 'Sound Of IWU',
    duration: '1 Weeks',
    role: 'UI Designer & React Developer',
    image: SoundOfIWU,
    description: 'Developed an introduction and onboarding website for SOWU (Sound of IWU), the university choir organization.',
    overview: 'Developed an introduction and onboarding website for SOWU (Sound of IWU), the university choir organization.',
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Laravel', 'MySQL', 'JWT Auth', 'RESTful API'],
    features: [
      'Home Page: Hero section, About Us (Profile and History), Event Banner',
      'Merchandise: UI for choir uniforms and accessories',
      'Contact & Social: Contact form, Social Media integration',
    ],
    results: [
      'Saved admin staff 5+ hours per week in content management',
      'Zero training required due to intuitive layout structure',
      'Fully responsive across desktop monitors and tablets'
    ],
    demoUrl: 'https://soundofiwu.com'
  },
  {
    id: 3,
    title: 'P3KD Web App',
    name: 'P3KD Web App',
    subtitle: 'Educational Web Portal',
    category: 'Full-Stack Web App',
    client: 'P3KD',
    duration: '3 Month',
    role: 'Web Developer',
    image: P3KD,
    description: 'Creating a CMS (Content Management System) for DKI Jakarta provincial health service using the Codeigniter 3 framework.',
    overview: 'Creating a CMS (Content Management System) for DKI Jakarta provincial health service using the Codeigniter 3 framework.',
    tags: ['Codeigniter 3', 'PostgreSQL', 'JQuery', 'JSON'],
    features: [
      'Manage health service articles, announcements, and public information',
      'Role-based content management for administrators and editors',
      'Media library management for documents and images',
      'Public website content publishing and scheduling'
    ],
    results: [
      'Centralized health information management in a single platform',
      'Reduced manual content update processes',
      'Improved accessibility of public health information'
    ],
    demoUrl: 'https://p3kd.com'
  },
  {
    id: 4,
    title: 'IFIK Telkom University',
    name: 'IFIK Telkom University',
    subtitle: 'Company Profile',
    category: 'Web Design & Web Developer',
    client: 'IFIK',
    duration: '6 Month',
    role: 'Web Developer',
    image: Ifik,
    description: 'Create an IFIK Landing Page display with modern design and responsive layout.',
    overview: 'Create an IFIK Landing Page display with modern design and responsive layout.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Codeigniter 3'],
    features: [
      'Home Page: Hero section, About Us (Profile and History), Event Banner',
      'About IFIK: UI for choir uniforms and accessories',
      'Contact & Social: Contact form, Social Media integration',
    ],
    results: [
      'Centralized information management in a single platform',
      'Reduced content update processes',
      'Improved accessibility of public information'
    ],
    demoUrl: 'https://ifik.telkomuniversity.ac.id/'
  }
];

export const faqsList = [
  {
    id: 1,
    q: 'Who are you, and what do you do?',
    a: 'I am Alif Alfarizi, a full-stack web developer and programmer working remotely from Bandung, Indonesia. I create modern, responsive, and high-performance websites for businesses and clients.'
  },
  {
    id: 2,
    q: 'What services do you provide?',
    a: 'I provide front-end development, back-end API development, performance optimization, and custom website maintenance.'
  },
  {
    id: 3,
    q: 'What technologies do you work with?',
    a: 'I work with modern web technologies including HTML, CSS, JavaScript, React.js, Node.js, Express, Bootstrap, jQuery, PHP, MySQL, MongoDB, Git, Figma, and WordPress.'
  },
  {
    id: 4,
    q: 'How do you approach a new project?',
    a: 'I analyze brand requirements, create wireframes and UI mockups, write clean scalable code, optimize for performance, and maintain continuous communication throughout launch.'
  },
  {
    id: 5,
    q: 'Can you redesign an existing website?',
    a: 'Yes, I specialize in revamping outdated websites to elevate their visual aesthetics, mobile responsiveness, speed, and conversion rates.'
  },
  {
    id: 6,
    q: 'How can I collaborate with you on a project?',
    a: 'You can fill out the "Get in touch" form below, email me directly at alifalfariziiwu@gmail.com, or contact me via phone at (62) 851-3729-5367.'
  }
];
