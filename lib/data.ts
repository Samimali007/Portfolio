import { ICaseStudy } from '@/types';

export const SITE_URL = 'https://portfolio-olive-zeta-o02q1cfx6p.vercel.app';

export const GENERAL_INFO = {
    name: 'Sami Mali',
    email: 'samimali0822@gmail.com',
    resume: '/Sami_Mali_UI_UX_Resume.pdf',
    behance: 'https://www.behance.net/samimali23',
};

export const SOCIAL_LINKS = [
    { name: 'Behance', url: GENERAL_INFO.behance },
    {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/mohammadsami-mali-048b92256',
    },
    { name: 'GitHub', url: 'https://github.com/Samimali007' },
];

export const HIGHLIGHTS = [
    { value: '3', label: 'Case studies' },
    { value: '40+', label: 'Screens designed' },
    { value: '1st', label: 'Place, UI/UX Expo' },
];

export const PROCESS = [
    {
        title: 'Understand',
        text: 'I audit what exists and look for the moments where people hesitate, get lost or lose trust.',
    },
    {
        title: 'Map the flow',
        text: 'I connect the steps from start to finish before drawing screens, so nothing important is missing.',
    },
    {
        title: 'Design the system',
        text: 'I set up colours, type, status styles and reusable components, then build every screen from them.',
    },
    {
        title: 'Prototype and hand over',
        text: 'I link the screens in Figma, cover empty and error states, and check that it is practical to build.',
    },
];

export const SKILLS = {
    Design: [
        'User flows',
        'Wireframing',
        'Interactive prototyping',
        'Information architecture',
        'Visual design',
        'Responsive design',
        'Usability evaluation',
    ],
    Tools: ['Figma', 'FigJam', 'Sketch', 'Photoshop', 'Illustrator'],
    'Front-end': [
        'HTML',
        'CSS',
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'Tailwind CSS',
        'Git',
    ],
};

export const BACKGROUND = [
    {
        type: 'Experience',
        title: 'Software Engineer Intern',
        place: 'Zeel Code Labs, Belagavi',
        date: 'Jan 2024 – Jun 2024',
        text: 'Connected front-end screens with REST APIs in an agile team, and learned how technical limits shape design and handoff.',
    },
    {
        type: 'Education',
        title: 'B.E. in Information Science',
        place: 'Atria Institute of Technology, Bengaluru',
        date: '2024 – 2027',
        text: 'Currently in the 7th semester.',
    },
    {
        type: 'Recognition',
        title: '1st place, “Design That Speaks”',
        place: 'UI/UX Expo, Atria Institute of Technology',
        text: 'Won with the Atria Student App redesign. Also shortlisted for Smart India Hackathon 2026 and certified in Fundamentals of UI/UX by Microsoft.',
    },
];

export const BUILDS = [
    {
        title: 'Rage Room POS',
        text: 'A live system a venue uses for bookings, digital waivers and UPI QR billing. Staff sign-in only.',
        stack: 'React, Supabase',
        url: 'https://pos.rageroom.in',
    },
    {
        title: 'Repo Tutor',
        text: 'Explains an unfamiliar GitHub repository from its link.',
        stack: 'React, TypeScript',
        url: 'https://repo-tutor.netlify.app',
    },
    {
        title: 'NISAR Terrain',
        text: 'Terrain visualisation in the browser.',
        stack: 'React, Three.js',
        url: 'https://nisar-terrian.netlify.app',
    },
];

const board = (
    src: string,
    width: number,
    height: number,
    title: string,
    text: string,
) => ({ src: `/work/${src}.webp`, width, height, title, text });

export const CASE_STUDIES: ICaseStudy[] = [
    {
        slug: 'quickpark',
        title: 'QuickPark',
        tagline: 'A calmer way to hand over the keys.',
        summary:
            'A mobile valet parking app for drivers in Bengaluru, designed from sign-up to vehicle return.',
        accent: '#E4032E',
        facts: [
            { label: 'Role', value: 'Product Designer' },
            { label: 'Platform', value: 'Mobile app' },
            { label: 'Tools', value: 'Figma, FigJam' },
            { label: 'Timeline', value: '8 weeks' },
        ],
        problem:
            'With valet parking, drivers hand over one of their most valuable belongings without knowing who has it, where it is, or when it will come back.',
        questions: [
            'Who is taking my car?',
            'Where is it right now?',
            'What will it cost, and when do I get it back?',
        ],
        decisions: [
            {
                title: 'Price before commitment',
                text: 'Drivers see the price, distance and availability of a valet point before they book.',
            },
            {
                title: 'A valet you can identify',
                text: 'The valet’s name, photo and verified status stay on screen during the handover.',
            },
            {
                title: 'One live journey',
                text: 'Booking status and arrival time appear together, so there is no need to call and ask.',
            },
            {
                title: 'Plan ahead',
                text: 'Drivers can schedule a valet for later and see the total before they confirm.',
            },
        ],
        cover: board(
            'quickpark-01',
            1400,
            875,
            'QuickPark',
            'Three QuickPark app screens: valet point, confirmed booking and live tracking',
        ),
        boards: [
            board(
                'quickpark-06',
                1400,
                933,
                'Onboarding',
                'Five short steps set up the driver and their vehicle, so later bookings are quicker.',
            ),
            board(
                'quickpark-07',
                1400,
                933,
                'Discovery and booking',
                'From finding a valet point to a confirmed booking, with the price visible along the way.',
            ),
            board(
                'quickpark-09',
                1400,
                933,
                'Scheduling and payment',
                'Drivers choose a time slot, review the total and find the booking again later.',
            ),
            board(
                'quickpark-05',
                1400,
                875,
                'Visual system',
                'Red leads the brand and main actions. Green and amber are kept for status.',
            ),
            board(
                'quickpark-11',
                1400,
                2115,
                'All screens',
                'Sixteen screens built from the same components.',
            ),
        ],
        figma: 'https://www.figma.com/design/Lcqg2AicbBXXYVjiC6qz50/QuickPark',
        behance: 'https://www.behance.net/gallery/256552087/QuickPark',
    },
    {
        slug: 'atria-student-app',
        title: 'Atria Student App',
        tagline: 'Campus, in one place.',
        summary:
            'A redesign of my college’s student app that brings deadlines, attendance, courses and files together.',
        accent: '#D43F27',
        badge: '1st place, UI/UX Expo',
        facts: [
            { label: 'Role', value: 'UI/UX Designer' },
            { label: 'Platform', value: 'Mobile app' },
            { label: 'Tools', value: 'Figma, Photoshop, Sketch' },
            { label: 'Status', value: 'Student concept' },
        ],
        problem:
            'Useful information was hard to reach in the existing college app. I audited it for usability gaps, unclear navigation and chances to improve the student experience.',
        questions: [
            'Where do I go for this?',
            'What matters today?',
            'Does every screen feel like the same app?',
        ],
        decisions: [
            {
                title: 'Today first',
                text: 'Home opens with deadlines, events and three quick tools.',
            },
            {
                title: 'Three clear tabs',
                text: 'Home, Calendar and Profile stay in the same place on every screen.',
            },
            {
                title: 'Status at a glance',
                text: 'Badges and progress bars show what is done and what is still due.',
            },
            {
                title: 'ID in your pocket',
                text: 'The virtual student ID card is one tap from Home.',
            },
        ],
        cover: board(
            'atria-01',
            1800,
            1125,
            'Atria Student App',
            'Three Atria Student App screens: attendance, home and calendar',
        ),
        boards: [
            board(
                'atria-06',
                1800,
                1368,
                'Getting started',
                'Students log in with details they already know and land on what is due.',
            ),
            board(
                'atria-07',
                1800,
                1287,
                'Daily use',
                'Home, calendar, attendance and courses share the same cards and layout.',
            ),
            board(
                'atria-08',
                1800,
                1285,
                'Student identity',
                'Profile, ID card and achievements live together. Personal details are hidden here.',
            ),
            board(
                'atria-10',
                1800,
                1371,
                'Design details',
                'Small patterns repeat across the app, so each new screen feels familiar.',
            ),
            board(
                'atria-05',
                1800,
                1004,
                'Visual system',
                'Atria red marks the main action and the current place in the app.',
            ),
            board(
                'atria-11',
                1800,
                1792,
                'All screens',
                'Ten screens, from first log in to achievements.',
            ),
        ],
        behance:
            'https://www.behance.net/gallery/260737809/Atria-Student-App-Redesign',
    },
    {
        slug: 'ai-agent-builder',
        title: 'AI Agent Builder',
        tagline: 'One clear path from idea to live agent.',
        summary:
            'A web app concept for creating, testing and publishing AI agents that answer customer calls and emails.',
        accent: '#3B5BDB',
        facts: [
            { label: 'Role', value: 'UI/UX Designer' },
            { label: 'Platform', value: 'Web app' },
            { label: 'Tools', value: 'Figma' },
            { label: 'Status', value: 'Product concept' },
        ],
        problem:
            'An AI agent has dozens of settings across models, voice, email and security. Showing them all at once makes it hard to know what matters now.',
        questions: [
            'Which setting comes first?',
            'Why can’t I continue?',
            'Can customers hear this yet?',
        ],
        decisions: [
            {
                title: 'Channels first',
                text: 'Choosing voice or email decides which settings the rest of the page shows.',
            },
            {
                title: 'Explain, don’t block',
                text: 'The main button always works. If something is missing, the page says what and where.',
            },
            {
                title: 'Test while editing',
                text: 'A test panel sits beside the settings, so changes can be tried without publishing.',
            },
            {
                title: 'Publish on purpose',
                text: 'A final step lists every change before it reaches customers.',
            },
        ],
        cover: board(
            'ai-agent-01',
            1800,
            1125,
            'AI Agent Builder',
            'AI Agent Builder prompt editor with the voice, email and chat channel cards',
        ),
        boards: [
            board(
                'ai-agent-06',
                1800,
                1485,
                'Create an agent',
                'The form adapts to the channel, so an email agent never shows voice options.',
            ),
            board(
                'ai-agent-07',
                1800,
                1496,
                'Error states',
                'A summary at the top and a message on the field explain what to fix.',
            ),
            board(
                'ai-agent-08',
                1800,
                2040,
                'Configure and test',
                'Edit on the left and run a test call on the right, with a live transcript.',
            ),
            board(
                'ai-agent-10',
                1800,
                1179,
                'Publish',
                'The dialog lists each change and names the new version.',
            ),
            board(
                'ai-agent-11',
                1800,
                1171,
                'Design details',
                'Focus, empty, error and unavailable states were designed with the main screens.',
            ),
            board(
                'ai-agent-12',
                1800,
                2937,
                'All screens',
                'Fifteen screens covering setup, errors, configuration and publishing.',
            ),
        ],
        behance:
            'https://www.behance.net/gallery/260737967/AI-Agent-Builder',
        figma: 'https://www.figma.com/design/xAlCWgKATCKLNl2tVHUGNz/AI-AGENT',
    },
];
