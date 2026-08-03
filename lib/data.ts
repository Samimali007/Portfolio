import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'samimali0822@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Sami Mali, I am reaching out to you because...',

    oldPortfolio: 'https://www.legacy.me.toinfinite.dev',
    upworkProfile: 'https://www.upwork.com/freelancers/samimali',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/samimali' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/samimali' },
    { name: 'facebook', url: 'https://www.facebook.com/samimali.2000' },
    { name: 'Old Version', url: GENERAL_INFO.oldPortfolio },
];

export const MY_STACK = {
    frontend: [
        {
            name: 'JavaScript',
            icon: '/logo/js.png',
        },
        {
            name: 'TypeScript',
            icon: '/logo/ts.png',
        },
        {
            name: 'React',
            icon: '/logo/react.png',
        },
        {
            name: 'Next.js',
            icon: '/logo/next.png',
        },
        {
            name: 'Redux',
            icon: '/logo/redux.png',
        },
        {
            name: 'Tailwind CSS',
            icon: '/logo/tailwind.png',
        },
        {
            name: 'GSAP',
            icon: '/logo/gsap.png',
        },
        {
            name: 'Framer Motion',
            icon: '/logo/framer-motion.png',
        },
        {
            name: 'Sass',
            icon: '/logo/sass.png',
        },
        {
            name: 'Bootstrap',
            icon: '/logo/bootstrap.svg',
        },
    ],
    backend: [
        {
            name: 'Node.js',
            icon: '/logo/node.png',
        },
        {
            name: 'NestJS',
            icon: '/logo/nest.svg',
        },
        {
            name: 'Express.js',
            icon: '/logo/express.png',
        },
    ],
    database: [
        {
            name: 'MySQL',
            icon: '/logo/mysql.svg',
        },
        {
            name: 'PostgreSQL',
            icon: '/logo/postgreSQL.png',
        },
        {
            name: 'MongoDB',
            icon: '/logo/mongodb.svg',
        },
        {
            name: 'Prisma',
            icon: '/logo/prisma.png',
        },
    ],
    tools: [
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'Docker',
            icon: '/logo/docker.svg',
        },
        {
            name: 'AWS',
            icon: '/logo/aws.png',
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'SIH 2025',
        slug: 'SIH-2025',
        sourceCode: 'https://github.com/Samimali007/SIH-2025',
        liveUrl: 'https://github.com/Samimali007/SIH-2025',
        year: 2025,
        description: 'Smart India Hackathon 2025 Project Solution.',
        role: 'Full Stack Developer',
        techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        thumbnail: '/projects/thumbnail/mti-electronics.webp',
        longThumbnail: '/projects/long/mti-electronics.webp',
        images: ['/projects/images/mti-electronics-1.webp'],
    },
    {
        title: 'Nisar Mission',
        slug: 'Nisar-Mission',
        sourceCode: 'https://github.com/Samimali007/Nisar-Mission',
        liveUrl: 'https://github.com/Samimali007/Nisar-Mission',
        year: 2025,
        description: 'Geospatial visualization and terrain intelligence platform.',
        role: 'Full Stack & Geospatial Dev',
        techStack: ['Three.js', 'React', 'Geospatial AI', 'TypeScript'],
        thumbnail: '/projects/thumbnail/mti-electronics.webp',
        longThumbnail: '/projects/long/mti-electronics.webp',
        images: ['/projects/images/mti-electronics-1.webp'],
    },
    {
        title: 'University Registration System',
        slug: 'University_Registration_System',
        sourceCode: 'https://github.com/Samimali007/University_Registration_System',
        liveUrl: 'https://github.com/Samimali007/University_Registration_System',
        year: 2024,
        description: 'Comprehensive student university course registration and management portal.',
        role: 'Full Stack Developer',
        techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
        thumbnail: '/projects/thumbnail/epikcart.jpg',
        longThumbnail: '/projects/long/epikcart.jpg',
        images: ['/projects/images/epikcart-1.png'],
    },
    {
        title: 'Online Course Registration',
        slug: 'Online_course_Registration',
        sourceCode: 'https://github.com/Samimali007/Online_course_Registration',
        liveUrl: 'https://github.com/Samimali007/Online_course_Registration',
        year: 2024,
        description: 'Web application for managing and enrolling in online courses seamlessly.',
        role: 'Frontend Developer',
        techStack: ['React', 'TypeScript', 'Tailwind CSS'],
        thumbnail: '/projects/thumbnail/property-pro.jpg',
        longThumbnail: '/projects/long/property-pro.jpg',
        images: ['/projects/images/property-pro-1.png'],
    },
    {
        title: 'Repo Tutor',
        slug: 'Repo-Tutor',
        sourceCode: 'https://github.com/Samimali007/Repo-Tutor',
        liveUrl: 'https://github.com/Samimali007/Repo-Tutor',
        year: 2025,
        description: 'Interactive AI tutor for understanding and navigating code repositories.',
        role: 'AI & Web Developer',
        techStack: ['TypeScript', 'Next.js', 'LLM', 'GitHub API'],
        thumbnail: '/projects/thumbnail/devLinks.jpg',
        longThumbnail: '/projects/long/devLinks.jpg',
        images: ['/projects/images/devLinks-1.png'],
    },
    {
        title: 'Enterprise AI Knowledge Assistant',
        slug: 'Enterprise-AI-Knowledge-Assistant',
        sourceCode: 'https://github.com/Samimali007/Enterprise-AI-Knowledge-Assistant',
        liveUrl: 'https://github.com/Samimali007/Enterprise-AI-Knowledge-Assistant',
        year: 2025,
        description: 'Enterprise-grade AI platform for knowledge management and semantic search.',
        role: 'AI Software Engineer',
        techStack: ['Python', 'FastAPI', 'RAG', 'Vector Store'],
        thumbnail: '/projects/thumbnail/consulting-finance.jpg',
        longThumbnail: '/projects/long/consulting-finance.jpg',
        images: ['/projects/images/consulting-finance-1.png'],
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Software Engineering Intern',
        company: 'Zeel Code Labs',
        duration: 'Jan 2024 - April 2024',
    },
];
