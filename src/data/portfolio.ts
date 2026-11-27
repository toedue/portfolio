export interface SkillItem {
  label: string;
  href: string;
  icon: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export type ProjectIconType = 'github' | 'external' | 'codeforces' | 'leetcode' | '';

export interface ProjectItem {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  github: string;
  demo: string;
  codeIcon: ProjectIconType;
  codeText: string;
  demoIcon: ProjectIconType;
  demoText: string;
  screen?: string;
}

export const CONTACT_EMAIL = 'toedue17@gmail.com';
export const CONTACT_PHONE = '+251966057389';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: [
      {
        label: 'Python',
        href: 'https://www.python.org',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg',
      },
      {
        label: 'JavaScript',
        href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg',
      },
      {
        label: 'HTML5',
        href: 'https://www.w3.org/html/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg',
      },
      {
        label: 'CSS3',
        href: 'https://www.w3schools.com/css/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original-wordmark.svg',
      },
      {
        label: 'TypeScript',
        href: 'https://www.typescriptlang.org/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg',
      },
    ],
  },
  {
    id: 'frontend-backend',
    title: 'Frontend & Backend',
    items: [
      {
        label: 'React',
        href: 'https://reactjs.org/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg',
      },
      {
        label: 'Next.js',
        href: 'https://nextjs.org/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg',
      },
      {
        label: 'Tailwind CSS',
        href: 'https://tailwindcss.com/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg',
      },
      {
        label: 'Node.js',
        href: 'https://nodejs.org',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original-wordmark.svg',
      },
      {
        label: 'Express.js',
        href: 'https://expressjs.com',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original-wordmark.svg',
      },
      {
        label: 'MongoDB',
        href: 'https://www.mongodb.com/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original-wordmark.svg',
      },
      {
        label: 'MySQL',
        href: 'https://www.mysql.com/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original-wordmark.svg',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML & Data Science',
    items: [
      {
        label: 'TensorFlow',
        href: 'https://www.tensorflow.org',
        icon: 'https://www.vectorlogo.zone/logos/tensorflow/tensorflow-icon.svg',
      },
      {
        label: 'Scikit-learn',
        href: 'https://scikit-learn.org/',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg',
      },
      {
        label: 'Pandas',
        href: 'https://pandas.pydata.org/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/2ae2a900d2f041da66e950e4d48052658d850630/icons/pandas/pandas-original.svg',
      },
      {
        label: 'NumPy',
        href: 'https://numpy.org/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/numpy/numpy-original.svg',
      },
      {
        label: 'Matplotlib',
        href: 'https://matplotlib.org/',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg',
      },
      {
        label: 'Seaborn',
        href: 'https://seaborn.pydata.org/',
        icon: 'https://seaborn.pydata.org/_images/logo-mark-lightbg.svg',
      },
    ],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX',
    items: [
      {
        label: 'Figma',
        href: 'https://www.figma.com/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg',
      },
    ],
  },
  {
    id: 'tools-databases',
    title: 'Tools & Databases',
    items: [
      {
        label: 'Git',
        href: 'https://git-scm.com/',
        icon: 'https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg',
      },
      {
        label: 'Visual Studio Code',
        href: 'https://code.visualstudio.com/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg',
      },
      {
        label: 'PostgreSQL',
        href: 'https://www.postgresql.org/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg',
      },
      {
        label: 'MySQL',
        href: 'https://www.mysql.com/',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original-wordmark.svg',
      },
      {
        label: 'Microsoft SQL Server',
        href: 'https://www.microsoft.com/en-us/sql-server',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'srahub',
    name: 'SRAHUB',
    desc: 'A deployed fullstack web platform built with Next.js and TypeScript — a live, production-ready site for community resource sharing. End-to-end: frontend, API, and deployment on Cloudflare Workers.',
    tags: ['Next.js', 'TypeScript', 'Fullstack', 'Deployed'],
    github: 'https://github.com/toedue/srahub',
    demo: 'https://srahub-web.srahub.workers.dev/',
    codeIcon: 'github',
    codeText: 'Code',
    demoIcon: 'external',
    demoText: 'Live',
    screen: 'https://srahub-web.srahub.workers.dev/',
  },
  {
    id: 'smart-campus',
    name: 'SMART CAMPUS',
    desc: 'An advanced AI study assistant designed to streamline student life through intelligent chat, document analysis, and academic organization. Features a specialized multi-model parallel generation engine for the highest quality responses.',
    tags: ['AI', 'Multi-model', 'Document Analysis', 'Python'],
    github: 'https://github.com/toedue/demo',
    demo: '',
    codeIcon: 'github',
    codeText: 'Code',
    demoIcon: '',
    demoText: '',
  },
  {
    id: 'mern-library',
    name: 'MERN LIBRARY MANAGEMENT',
    desc: 'A full-stack library management system built with the MERN stack as the ASTUMSJ Bootcamp final project. Covers book records, borrowing management, and admin dashboards — built collaboratively by bootcamp graduates.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Full-Stack'],
    github: 'https://github.com/orgs/ASTUMSJ-Bootcamp-Final-Project/repositories',
    demo: '',
    codeIcon: 'github',
    codeText: 'Code',
    demoIcon: '',
    demoText: '',
  },
  {
    id: 'financial-inclusion',
    name: 'FINANCIAL INCLUSION — ZINDI',
    desc: 'Ensemble ML pipeline (XGBoost, LightGBM, CatBoost) predicting bank account ownership across East Africa. Includes feature engineering, stacking, dual-threshold optimization, and leakage-aware submission strategy.',
    tags: ['Python', 'XGBoost', 'LightGBM', 'Pandas', 'Scikit-learn'],
    github:
      'https://github.com/toedue/python-for-ds-bootcamp/tree/main/ASTU%20Community%20Financial%20Inclusion%20Hackathon',
    demo: '',
    codeIcon: 'github',
    codeText: 'Code',
    demoIcon: '',
    demoText: '',
  },
  {
    id: 'competitive-programming',
    name: 'COMPETITIVE PROGRAMMING',
    desc: 'Curated Codeforces & LeetCode solutions in Python covering BFS/DFS, topological sort, binary tree construction, sliding window, ceiling division, and simulation problems — with documented edge case analysis.',
    tags: ['Python', 'Algorithms', 'Data Structures', 'Codeforces', 'LeetCode'],
    github: 'https://github.com/toedue/codeforces-solutions-python',
    demo: 'https://github.com/toedue/leetcode-solutions-python',
    codeIcon: 'codeforces',
    codeText: 'Codeforces',
    demoIcon: 'leetcode',
    demoText: 'LeetCode',
  },
];

export const PORTFOLIO_LINKS = [
  {
    id: 'gh',
    label: 'GH',
    name: 'GitHub',
    href: 'https://github.com/toedue',
    display: 'github.com/toedue',
  },
  {
    id: 'cf',
    label: 'CF',
    name: 'Codeforces',
    href: 'https://codeforces.com/profile/toedue',
    display: 'codeforces.com/profile/toedue',
  },
  {
    id: 'lc',
    label: 'LC',
    name: 'LeetCode',
    href: 'https://leetcode.com/u/toedue/',
    display: 'leetcode.com/u/toedue',
  },
  {
    id: 'zindi',
    label: 'ZN',
    name: 'Zindi',
    href: 'https://zindi.world/users/toedue',
    display: 'zindi.world/users/toedue',
  },
] as const;
