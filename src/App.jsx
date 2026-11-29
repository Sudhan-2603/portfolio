import { useState, useRef, useEffect } from 'react';
import logoImg from './assets/Logo-trans.png';
import aboutAvatarImg from './assets/about_avatar.jpg';
import resumePdf from './assets/certificate/resume.PDF';
import TechText from './TechText';
import DotGrid from './DotGrid';
import StrokeText from './StrokeText';
import CertificatesSection from './components/Certificates/CertificatesSection';
import InteractiveContactFooter from './components/Footer/InteractiveContactFooter';

import dayLogo from './assets/Day-logo.png';
import daybitLogo from './assets/Daybit-logo.png';
import youtifyLogo from './assets/Youtify-logo.png';
import ticketifyImg from './assets/Ticketify.png';
import skoolErpImg from './assets/Skool-Erp.jpg';
import campayImg from './assets/Campay.png';

const PROJECTS_DATA = [
    {
        id: 'project-day',
        number: '01',
        title: 'Day',
        categoryBadge: 'Personal Intelligence',
        tagline: 'Day is an Personal Intelligence for an Windows, Mobile you can integrate with an Google Gemini CLI, Claude and other LLMs.',
        spec1: 'Gemini CLI · Claude',
        spec2: 'Windows · Mobile',
        pillTag: 'Personal AI',
        btnText: 'View Project',
        link: 'https://github.com/Sudhan-2603/Day',
        sourceLink: 'https://github.com/Sudhan-2603/Day',
        image: dayLogo,
    },
    {
        id: 'project-daybit',
        number: '02',
        title: 'Daybit',
        categoryBadge: 'Full-Stack · Tauri',
        tagline: 'Minimalist real-time cross-platform task workspace built with React 19, TypeScript, Rust (Axum), MongoDB, WebSockets & Tauri 2.',
        spec1: 'React 19 · Rust Axum',
        spec2: 'Tauri 2 Cross-Platform',
        pillTag: 'v0.2.0 Release',
        btnText: 'View Project',
        link: 'https://daybit.sudhan.website',
        sourceLink: 'https://github.com/Sudhan-2603/Daybit',
        image: daybitLogo,
    },
    {
        id: 'project-youtify',
        number: '03',
        title: 'Youtify',
        categoryBadge: 'Open Source',
        tagline: 'Ad-free YouTube & streaming music audio client',
        spec1: 'React · Audio',
        spec2: 'Media App',
        pillTag: 'Open Audio',
        btnText: 'View Project',
        link: 'https://github.com/Sudhan-2603/Youtify',
        sourceLink: 'https://github.com/Sudhan-2603/Youtify',
        image: youtifyLogo,
    },
    {
        id: 'project-ticketify',
        number: '04',
        title: 'Ticketify',
        categoryBadge: 'Web App',
        tagline: 'Event ticketing, QR validation & booking platform',
        spec1: 'MERN Stack',
        spec2: 'Full-Stack',
        pillTag: 'Production',
        btnText: 'View Project',
        link: 'https://ticketify-19t0.onrender.com',
        sourceLink: 'https://github.com/Sudhan-2603/Ticketify',
        image: ticketifyImg,
    },
    {
        id: 'project-skool-erp',
        number: '05',
        title: 'Skool ERP',
        categoryBadge: 'Enterprise SaaS',
        tagline: 'All-in-one school grading & attendance portal',
        spec1: 'React · Firebase',
        spec2: 'SaaS ERP',
        pillTag: 'Cloud ERP',
        btnText: 'View Project',
        link: 'https://skool.sudhan.website',
        sourceLink: 'https://github.com/Sudhan-2603/Skool',
        image: skoolErpImg,
    },
    {
        id: 'project-campay',
        number: '06',
        title: 'Campay',
        categoryBadge: 'UI/UX Design',
        tagline: 'University campus academic lifecycle design system',
        spec1: 'Figma UI/UX',
        spec2: 'Design System',
        pillTag: 'Figma UI',
        btnText: 'View Design',
        link: 'https://www.behance.net/sudharsank18',
        sourceLink: null,
        image: campayImg,
    },
    {
        id: 'project-fity',
        number: '07',
        title: 'Fity',
        categoryBadge: 'Mobile UI/UX',
        tagline: 'Gamified workout & daily health tracking mobile UI',
        spec1: 'Figma · Proto',
        spec2: 'Mobile App',
        pillTag: 'Mobile App',
        btnText: 'View Prototype',
        link: 'https://www.figma.com/proto/qgTDM9Cqaz8tUbSsJlW7bS/Product-Design?node-id=64-1908&p=f&t=4LHjLm2vO432UQ1g-0&scaling=scale-down&content-scaling=fixed&page-id=64%3A1908&starting-point-node-id=5707%3A3138',
        sourceLink: null,
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 'project-bank-management',
        number: '08',
        title: 'Bank Management System',
        categoryBadge: 'Core Systems',
        tagline: 'C++ banking application for account and transaction management',
        spec1: 'C++',
        spec2: 'Banking Core',
        pillTag: 'C++ Systems',
        btnText: 'View Project',
        link: 'https://github.com/Sudhan-2603/Bank-Management',
        sourceLink: 'https://github.com/Sudhan-2603/Bank-Management',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    },
];

const SKILLS_DATA = [
    {
        category: 'HTML, CSS & JS',
        badge: 'Frontend',
        items: [
            {
                id: 'html5',
                name: 'HTML5',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M4 3l1.5 17L12 22l6.5-2L20 3H4zm13.3 4.2l-.2 2.5H9.6l.2 2.3h7l-.5 5.5-4.3 1.2-4.3-1.2-.3-3.2h2.2l.1 1.6 2.3.6 2.3-.6.2-2.4H7.2L6.6 7.2h10.7z" fill="#E44D26" />
                    </svg>
                ),
            },
            {
                id: 'css3',
                name: 'CSS3',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M4 3l1.5 17L12 22l6.5-2L20 3H4zm13.3 4.2l-1 10.3-4.3 1.2-4.3-1.2-.3-3.2h2.2l.1 1.6 2.3.6 2.3-.6.3-3.6H7.4l-.2-2.3h9.3l.2-2.6H6.9L6.7 7.2h10.6z" fill="#1572B6" />
                    </svg>
                ),
            },
            {
                id: 'javascript',
                name: 'JavaScript',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
                        <path d="M7 17.5c.6.9 1.4 1.5 2.6 1.5 1.3 0 2.2-.7 2.2-2.1v-5.4h-1.9v5.4c0 .5-.3.8-.8.8-.4 0-.7-.3-.9-.7l-1.2.5zm7.3-.2c.7.9 1.7 1.5 3 1.5 1.7 0 2.8-.9 2.8-2.3 0-1.4-.9-2-2.3-2.6l-.8-.3c-.8-.3-1.2-.7-1.2-1.2 0-.6.5-1.1 1.3-1.1.7 0 1.3.3 1.7.9l1.4-1c-.8-1-1.8-1.4-3.1-1.4-1.7 0-2.8.9-2.8 2.2 0 1.3.8 1.9 2.2 2.5l.8.3c.9.4 1.4.8 1.4 1.4 0 .7-.6 1.2-1.5 1.2-.9 0-1.6-.4-2.1-1.2l-1.3.8z" fill="#000000" />
                    </svg>
                ),
            },
        ],
    },
    {
        category: 'FLUTTER',
        badge: 'Mobile & Multiplatform',
        items: [
            {
                id: 'flutter',
                name: 'Flutter',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M13.5 2L4 11.5l2.8 2.8L19.2 2H13.5z" fill="#42A5F5" />
                        <path d="M13.5 12.5l-4.5 4.5 4.5 4.5h5.7l-4.5-4.5 4.5-4.5h-5.7z" fill="#0D47A1" />
                        <path d="M9 17l2.5 2.5 4-4-2.5-2.5-4 4z" fill="#29B6F6" />
                    </svg>
                ),
            },
        ],
    },
    {
        category: 'MERN STACK',
        badge: 'Full-Stack Ecosystem',
        items: [
            {
                id: 'mongodb',
                name: 'MongoDB',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2C12 2 6 7.5 6 13c0 3.3 2.7 6 6 7 3.3-1 6-3.7 6-7 0-5.5-6-11-6-11z" fill="#47A248" />
                        <path d="M12 2v18c.3 0 .7-.1 1-.2 2.6-.9 4.7-3.2 4.7-6.8 0-4.8-4.7-9.5-5.7-11z" fill="#499D4A" />
                        <path d="M12 19.5v2.5c-.3 0-.6-.1-.9-.2L12 19.5z" fill="#3F9142" />
                    </svg>
                ),
            },
            {
                id: 'express',
                name: 'Express.js',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="4" fill="#000000" />
                        <text x="12" y="16.5" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ex</text>
                    </svg>
                ),
            },
            {
                id: 'react',
                name: 'React',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke="#00D8FF" strokeWidth="1.5" />
                        <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(60 12 12)" />
                        <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(120 12 12)" />
                        <circle cx="12" cy="12" r="1.8" fill="#00D8FF" />
                    </svg>
                ),
            },
            {
                id: 'nodejs',
                name: 'Node.js',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2l8.5 4.9v9.8L12 21.6 3.5 16.7V6.9L12 2z" stroke="#339933" strokeWidth="1.6" fill="rgba(51, 153, 51, 0.15)" />
                        <path d="M12 6.5v11m-4.5-8l4.5 2.5 4.5-2.5" stroke="#339933" strokeWidth="1.5" />
                    </svg>
                ),
            },
        ],
    },
    {
        category: 'THREE.JS, GSAP',
        badge: 'Creative & 3D Web',
        items: [
            {
                id: 'threejs',
                name: 'Three.js',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.2l6.8 3.8L12 11.8 5.2 8 12 4.2zM4.8 9.5l6.2 3.5v7.2L4.8 16.5V9.5zm8.4 10.7v-7.2l6.2-3.5v7l-6.2 3.7z" fill="#000000" />
                    </svg>
                ),
            },
            {
                id: 'gsap',
                name: 'GSAP',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="4" fill="#0AE448" />
                        <path d="M5 12a7 7 0 1 1 14 0 7 7 0 0 1-14 0zm7-4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" fill="#000000" />
                    </svg>
                ),
            },
        ],
    },
    {
        category: 'C, C++, JAVA',
        badge: 'Core Programming',
        items: [
            {
                id: 'c',
                name: 'C',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 13.5c-.8 1-2.1 1.7-3.7 1.7-3.1 0-5.3-2.3-5.3-5.2s2.2-5.2 5.3-5.2c1.6 0 2.9.7 3.7 1.7l-1.5 1.4c-.6-.7-1.3-1.1-2.2-1.1-1.9 0-3.2 1.4-3.2 3.2s1.3 3.2 3.2 3.2c.9 0 1.6-.4 2.2-1.1l1.5 1.4z" fill="#659AD2" />
                    </svg>
                ),
            },
            {
                id: 'cpp',
                name: 'C++',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M11 5c-3.9 0-7 3.1-7 7s3.1 7 7 7c2.4 0 4.5-1.2 5.7-3.1l-2.1-1.3C13.8 15.7 12.5 16.5 11 16.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5c1.5 0 2.8.8 3.6 1.9l2.1-1.3C15.5 6.2 13.4 5 11 5zm7 4h1.5v2H21v1.5h-1.5V14H18v-1.5h-1.5V11H18V9zm4 0h1.5v2H25v1.5h-1.5V14H22v-1.5h-1.5V11H22V9z" fill="#00599C" />
                    </svg>
                ),
            },
            {
                id: 'java',
                name: 'Java',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M7.8 17.5c2.3.3 5.4.3 7.4-.7-1.8-.7-3.8-.8-5.6-.6-1 .1-1.6.5-1.8 1.3zm8.3-3.6c-2.7 1.2-6.5.9-9.1-.2.8-.7 2-.9 3.2-1 2.2-.1 4.2.4 5.9 1.2zm-2.4-5.2c.4 1.1-.3 2.1-1.2 3.1 1.6-.5 3-1.6 3.1-3.1.1-1.3-.8-2.3-1.9-3.2-.2 1.1-.3 2.2 0 3.2zm-2.3-4.7c-1.3 1.4-2.1 3-2.1 4.8 1-.4 2.1-.9 2.8-1.7 1-1.1 1.2-2.3.9-3.1-.5 0-1.1 0-1.6 0zm-5 15.6c4.2.4 9.4.1 13.2-1.7-.8-.4-1.8-.7-2.7-.9-3.4-.6-7.2-.2-10.5 1.5 0 .4 0 .8 0 1.1z" fill="#E76F00" />
                    </svg>
                ),
            },
        ],
    },
    {
        category: 'TOOLS',
        badge: 'Design & Workflow',
        items: [
            {
                id: 'figma',
                name: 'Figma',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <rect x="7" y="2" width="5" height="5" rx="2.5" fill="#F24E1E" />
                        <rect x="12" y="2" width="5" height="5" rx="2.5" fill="#FF7262" />
                        <rect x="7" y="7" width="5" height="5" rx="2.5" fill="#A259FF" />
                        <circle cx="14.5" cy="9.5" r="2.5" fill="#1ABCFE" />
                        <rect x="7" y="12" width="5" height="5" rx="2.5" fill="#0ACF83" />
                    </svg>
                ),
            },
            {
                id: 'firebase',
                name: 'Firebase',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M4.5 17.5L8 3.5l3.5 6.5-7 7.5z" fill="#FFA000" />
                        <path d="M4.5 17.5l7.5 4.5 7.5-4.5-3.5-12.5-4 5-7.5 7.5z" fill="#FFCA28" />
                        <path d="M12 22l7.5-4.5L16 5 12 22z" fill="#F57C00" />
                    </svg>
                ),
            },
            {
                id: 'wix',
                name: 'Wix Studio',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="4" fill="#000000" />
                        <text x="12" y="16" fill="#ffffff" fontSize="10.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">WIX</text>
                    </svg>
                ),
            },
            {
                id: 'git',
                name: 'Git',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M21.6 10.9L13.1 2.4a1.7 1.7 0 0 0-2.4 0L8.3 4.8l3 3a2 2 0 0 1 2.6 2.6l2.9 2.9a2 2 0 1 1-1.2 1.2l-2.7-2.7v5a2 2 0 1 1-1.7 0v-5.2a2 2 0 0 1-.9-.5L5.7 8.5l-3.3 3.3a1.7 1.7 0 0 0 0 2.4l8.5 8.5c.7.7 1.7.7 2.4 0l8.3-8.3a1.7 1.7 0 0 0 0-2.5z" fill="#F05032" />
                    </svg>
                ),
            },
        ],
    },
    {
        category: 'SQL',
        badge: 'Databases & RDBMS',
        items: [
            {
                id: 'sql',
                name: 'SQL',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <ellipse cx="12" cy="6" rx="8" ry="3" stroke="#00758F" strokeWidth="1.8" />
                        <path d="M4 6v5c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="#00758F" strokeWidth="1.8" />
                        <path d="M4 11v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" stroke="#00758F" strokeWidth="1.8" />
                    </svg>
                ),
            },
        ],
    },
    {
        category: 'ZOHO CLOUD',
        badge: 'Cloud & Low-Code Ecosystem',
        items: [
            {
                id: 'zohocrm',
                name: 'Zoho CRM',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="5" fill="#E1251B" />
                        <path d="M7 6h10v3h-7v2h6v3h-6v4H7V6z" fill="#ffffff" />
                        <circle cx="17" cy="17" r="2" fill="#FFB400" />
                    </svg>
                ),
            },
            {
                id: 'zohocreator',
                name: 'Zoho Creator',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="5" fill="#0083CB" />
                        <path d="M6 12l4-5h4l-4 5 4 5h-4l-4-5zm6-5h4l4 5-4 5h-4l4-5-4-5z" fill="#ffffff" />
                    </svg>
                ),
            },
            {
                id: 'zohocatalyst',
                name: 'Zoho Catalyst',
                icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="5" fill="#138808" />
                        <path d="M13 3L6 14h5l-2 7 9-12h-5l2-6z" fill="#ffffff" />
                    </svg>
                ),
            },
        ],
    },
];

const ALL_SKILLS = SKILLS_DATA.flatMap((group) => group.items);

export default function App() {
    // Splash screen state before entering home section (skip if arriving via a section hash link)
    const [showSplash, setShowSplash] = useState(() => !window.location.hash);
    const [splashFading, setSplashFading] = useState(false);

    useEffect(() => {
        if (window.location.hash) {
            const targetId = window.location.hash.slice(1);
            const scrollToTarget = () => {
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
            };
            requestAnimationFrame(scrollToTarget);
            const settleTimer = setTimeout(scrollToTarget, 150);
            return () => clearTimeout(settleTimer);
        }

        // Animation timeline: drawDuration (1.6s) + fillDelay (0.2s) + fillDuration (~0.8s) = ~2.6s
        // Start fade out after text drawing & wipe fill completes
        const fadeTimer = setTimeout(() => {
            setSplashFading(true);
        }, 2700);

        // Remove from DOM after fade-out transition finishes
        const exitTimer = setTimeout(() => {
            setShowSplash(false);
        }, 3500);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(exitTimer);
        };
    }, []);

    useEffect(() => {
        if (showSplash) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [showSplash]);

    const handleDismissSplash = () => {
        setSplashFading(true);
        setTimeout(() => setShowSplash(false), 600);
    };

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    const [aboutBulletsVisible, setAboutBulletsVisible] = useState(false);
    const bulletListRef = useRef(null);
    const projectsSectionRef = useRef(null);
    const projectsTrackRef = useRef(null);

    const skillsRef = useRef(null);
    const [isSkillsVisible, setIsSkillsVisible] = useState(false);

    // Home screen exit animation: vanish into small dots on scroll
    const heroSectionRef = useRef(null);
    const heroVanishCanvasRef = useRef(null);
    const [heroExitProgress, setHeroExitProgress] = useState(0);

    useEffect(() => {
        const canvas = heroVanishCanvasRef.current;
        const heroEl = heroSectionRef.current;
        if (!canvas || !heroEl) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = heroEl.offsetWidth;
        let height = canvas.height = heroEl.offsetHeight;

        const onResize = () => {
            if (!heroEl) return;
            width = canvas.width = heroEl.offsetWidth;
            height = canvas.height = heroEl.offsetHeight;
        };
        window.addEventListener('resize', onResize);

        // Generate small dots dispersed across the hero content region
        const PARTICLE_COUNT = 230;
        const particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const rx = (Math.random() - 0.5) * (width * 0.72) + width * 0.5;
            const ry = (Math.random() - 0.5) * (height * 0.65) + height * 0.45;
            const angle = Math.random() * Math.PI * 2;
            const speed = 70 + Math.random() * 200;
            particles.push({
                origX: rx,
                origY: ry,
                dx: Math.cos(angle) * speed,
                dy: Math.sin(angle) * speed - 50,
                size: 1.2 + Math.random() * 2.2,
                color: Math.random() < 0.18 ? '#3D5EE1' : '#000000',
            });
        }

        let progress = 0;
        let rafId = 0;

        const render = () => {
            rafId = 0;
            ctx.clearRect(0, 0, width, height);

            if (progress > 0.01 && progress < 0.99) {
                const alpha = Math.sin(progress * Math.PI);
                const spread = Math.pow(progress, 1.2);
                for (let i = 0; i < particles.length; i++) {
                    const pt = particles[i];
                    const x = pt.origX + pt.dx * spread;
                    const y = pt.origY + pt.dy * spread;

                    ctx.beginPath();
                    ctx.arc(x, y, pt.size * (1 - progress * 0.35), 0, Math.PI * 2);
                    ctx.fillStyle = pt.color;
                    ctx.globalAlpha = alpha * 0.85;
                    ctx.fill();
                }
                ctx.globalAlpha = 1.0;
            }
        };

        const handleScroll = () => {
            const heroHeight = heroEl.offsetHeight || 500;
            const scrollY = window.scrollY;
            const p = Math.min(1, Math.max(0, scrollY / (heroHeight * 0.65)));
            progress = p;
            setHeroExitProgress(p);
            if (!rafId) {
                rafId = requestAnimationFrame(render);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('resize', onResize);
            window.removeEventListener('scroll', handleScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    // Interactive mouse tracking for Projects section DotGrid hover spotlight
    const [projectsMousePos, setProjectsMousePos] = useState({ x: -1000, y: -1000 });
    const [isProjectsHovered, setIsProjectsHovered] = useState(false);

    const handleProjectsMouseMove = (e) => {
        if (!projectsSectionRef.current) return;
        const rect = projectsSectionRef.current.getBoundingClientRect();
        setProjectsMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    // Track horizontal scroll ratio for background dots parallax (right to left)
    const [trackScrollRatio, setTrackScrollRatio] = useState(0);

    const handleTrackScroll = () => {
        const el = projectsTrackRef.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        if (max > 0) {
            setTrackScrollRatio(el.scrollLeft / max);
        }
    };

    const scrollProjects = (direction) => {
        if (!projectsTrackRef.current) return;
        const offset = direction === 'left' ? -380 : 380;
        projectsTrackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    };

    // Horizontal scroll lock: Lock vertical scroll and advance horizontal carousel until start/end boundary (all screens & mobile touch)
    useEffect(() => {
        const sectionEl = projectsSectionRef.current;
        const trackEl = projectsTrackRef.current;
        if (!sectionEl || !trackEl) return;

        let isHovered = false;
        const onEnter = () => { isHovered = true; };
        const onLeave = () => { isHovered = false; };
        sectionEl.addEventListener('mouseenter', onEnter);
        sectionEl.addEventListener('mouseleave', onLeave);

        // Accurately determine if the last card has reached the center of the viewport/track (or max scroll)
        const checkAtEnd = () => {
            const maxScroll = trackEl.scrollWidth - trackEl.clientWidth;
            if (maxScroll <= 5) return true;
            if (trackEl.scrollLeft >= maxScroll - 35) return true;

            const cards = trackEl.querySelectorAll('.project-card');
            if (cards.length > 0) {
                const lastCard = cards[cards.length - 1];
                const lastRect = lastCard.getBoundingClientRect();
                const trackRect = trackEl.getBoundingClientRect();
                const lastCenterX = lastRect.left + lastRect.width / 2;
                const trackCenterX = trackRect.left + trackRect.width / 2;
                // When the last card's horizontal center reaches the center of the carousel (with buffer)
                if (lastCenterX <= trackCenterX + 35) {
                    return true;
                }
            }
            return false;
        };

        // Accurately determine if the first card has reached the center of the viewport/track (or start scroll)
        const checkAtStart = () => {
            if (trackEl.scrollLeft <= 35) return true;

            const cards = trackEl.querySelectorAll('.project-card');
            if (cards.length > 0) {
                const firstCard = cards[0];
                const firstRect = firstCard.getBoundingClientRect();
                const trackRect = trackEl.getBoundingClientRect();
                const firstCenterX = firstRect.left + firstRect.width / 2;
                const trackCenterX = trackRect.left + trackRect.width / 2;
                // When the first card's horizontal center reaches the center of the carousel (with buffer)
                if (firstCenterX >= trackCenterX - 35) {
                    return true;
                }
            }
            return false;
        };

        const handleWheel = (e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

            const maxScroll = trackEl.scrollWidth - trackEl.clientWidth;
            if (maxScroll <= 5) return;

            const rect = sectionEl.getBoundingClientRect();
            const trackRect = trackEl.getBoundingClientRect();
            const trackCenterY = trackRect.top + trackRect.height / 2;
            const screenCenterY = window.innerHeight / 2;
            const isMobile = window.innerWidth <= 768;

            // On mobile view, lock ONLY when the carousel comes to the center of the screen
            const inMobileLockZone = Math.abs(trackCenterY - screenCenterY) <= 85 ||
                (trackRect.top <= screenCenterY && trackRect.bottom >= screenCenterY);
            const inDesktopLockZone = rect.top <= 76 + 80 && rect.bottom >= window.innerHeight * 0.45;
            const shouldIntercept = isMobile ? inMobileLockZone : (isHovered || inDesktopLockZone);

            if (!shouldIntercept) return;

            const delta = e.deltaY;
            const scrollingDown = delta > 0;
            const scrollingUp = delta < 0;

            if (scrollingDown) {
                // If end card reached center or track is at end: DO NOT lock vertical scroll! Allow downward scroll to Skills!
                if (checkAtEnd()) {
                    return;
                }

                e.preventDefault();
                if (rect.top > 76 + 5 && rect.top < 220) {
                    window.scrollBy({ top: rect.top - 76, behavior: 'auto' });
                }
                const prevLeft = trackEl.scrollLeft;
                trackEl.scrollLeft += delta;
                if (trackEl.scrollLeft === prevLeft || checkAtEnd()) {
                    return;
                }
            } else if (scrollingUp) {
                // If first card reached center or track is at start: DO NOT lock vertical scroll! Allow upward scroll to About!
                if (checkAtStart()) {
                    return;
                }

                e.preventDefault();
                if (rect.bottom < window.innerHeight - 5 && rect.bottom > window.innerHeight - 220) {
                    window.scrollBy({ top: rect.bottom - window.innerHeight, behavior: 'auto' });
                }
                const prevLeft = trackEl.scrollLeft;
                trackEl.scrollLeft += delta;
                if (trackEl.scrollLeft === prevLeft || checkAtStart()) {
                    return;
                }
            }
        };

        // Mobile touch gesture support: lock vertical scroll ONLY when carousel is centered in the screen
        let touchStartY = 0;
        let touchStartX = 0;

        const onTouchStart = (e) => {
            if (e.touches && e.touches.length > 0) {
                touchStartY = e.touches[0].clientY;
                touchStartX = e.touches[0].clientX;
            }
        };

        const onTouchMove = (e) => {
            if (!e.touches || e.touches.length === 0) return;
            const maxScroll = trackEl.scrollWidth - trackEl.clientWidth;
            if (maxScroll <= 5) return;

            const currentY = e.touches[0].clientY;
            const currentX = e.touches[0].clientX;
            const deltaY = touchStartY - currentY;
            const deltaX = touchStartX - currentX;

            const trackRect = trackEl.getBoundingClientRect();
            const trackCenterY = trackRect.top + trackRect.height / 2;
            const screenCenterY = window.innerHeight / 2;

            // Mobile: lock vertical scroll ONLY when the carousel comes to the center of the screen
            const inMobileLockZone = Math.abs(trackCenterY - screenCenterY) <= 100 ||
                (trackRect.top <= screenCenterY && trackRect.bottom >= screenCenterY);

            if (!inMobileLockZone) return;

            // Only intercept predominantly vertical swipes
            if (Math.abs(deltaY) > Math.abs(deltaX)) {
                const swipingDown = deltaY > 0;
                const swipingUp = deltaY < 0;

                if (swipingDown) {
                    if (checkAtEnd()) {
                        // End card at center: completely unlock vertical scroll down!
                        return;
                    }
                    e.preventDefault();
                    trackEl.scrollLeft += deltaY * 1.35;
                    touchStartY = currentY;
                } else if (swipingUp) {
                    if (checkAtStart()) {
                        // First card at center: completely unlock vertical scroll up!
                        return;
                    }
                    e.preventDefault();
                    trackEl.scrollLeft += deltaY * 1.35;
                    touchStartY = currentY;
                }
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('touchstart', onTouchStart, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: false });

        return () => {
            sectionEl.removeEventListener('mouseenter', onEnter);
            sectionEl.removeEventListener('mouseleave', onLeave);
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchstart', onTouchStart);
            window.removeEventListener('touchmove', onTouchMove);
        };
    }, []);

    useEffect(() => {
        const sections = [
            ['hero', 'hero'],
            ['about', 'about'],
            ['projects', 'projects'],
            ['skills', 'skills'],
            ['certificates', 'certificates'],
        ];
        let sectionObserver;

        const observeSections = () => {
            sectionObserver?.disconnect();
            if (typeof IntersectionObserver === 'undefined') return;

            const targets = sections
                .map(([id, name]) => ({ element: document.getElementById(id), name }))
                .filter(({ element }) => element);

            sectionObserver = new IntersectionObserver((entries) => {
                const activeEntry = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (activeEntry) {
                    const section = targets.find(({ element }) => element === activeEntry.target);
                    if (section) setActiveSection(section.name);
                }
            }, { rootMargin: '-20% 0px -65% 0px' });

            targets.forEach(({ element }) => sectionObserver.observe(element));
        };

        observeSections();
        const mutationObserver = new MutationObserver(observeSections);
        const rootEl = document.querySelector('.portfolio-app');
        if (rootEl) {
            mutationObserver.observe(rootEl, { childList: true, subtree: true });
        }

        return () => {
            sectionObserver?.disconnect();
            mutationObserver.disconnect();
        };
    }, []);

    // Trigger about section professional summary bullet list linear left-to-right entry animation on scroll
    useEffect(() => {
        const el = bulletListRef.current;
        if (!el) return;

        if (typeof IntersectionObserver === 'undefined') {
            const timer = setTimeout(() => setAboutBulletsVisible(true), 0);
            return () => clearTimeout(timer);
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setAboutBulletsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Trigger skills section bounce entry animation on scroll
    useEffect(() => {
        const el = skillsRef.current;
        if (!el) return;

        if (typeof IntersectionObserver === 'undefined') {
            const timer = setTimeout(() => setIsSkillsVisible(true), 0);
            return () => clearTimeout(timer);
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsSkillsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Professional Summary bullet points for character-by-character animation
    const professionalSummaryBullets = [
        "Innovative and user-centric UI/UX Designer and Web/App Developer bridging the gap between design concepts and functional code.",
        "Design web and mobile interfaces in Figma, from wireframes to prototypes.",
        "Build web and native apps with TypeScript, Rust, Firebase, Flutter, Three.js, GSAP, Webflow and the Zoho platform.",
        "Adept at leveraging Zoho Creator, Zoho CRM, Zoho Catalyst and Zoho products to develop responsive web and mobile applications, automate business workflows, streamline customer relationship management, and deliver scalable, user-friendly digital solutions within the Zoho ecosystem.",
    ];

    const handleNavigateToContact = (e) => {
        e?.preventDefault?.();
        setMobileMenuOpen(false);
        document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="portfolio-app">
            {/* Splash Screen with StrokeText Animation */}
            {showSplash && (
                <div
                    className={`splash-screen ${splashFading ? 'splash-fading' : ''}`}
                    onClick={handleDismissSplash}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Welcome Splash"
                >
                    <div className="splash-container">
                        <StrokeText
                            text="SUDHAN"
                            strokeColor="#A78BFA"
                            fillColor="#ffffff"
                            strokeStyle="solid"
                            strokeWidth={1.4}
                            dashLength={10}
                            drawDuration={1.6}
                            fillDelay={0.2}
                            stagger={0.05}
                            ease="power2.out"
                            trigger="mount"
                            fillMode="wipe"
                            wipeFrom="left"
                            fontSize={128}
                            fontWeight={800}
                            letterSpacing={-4}
                            marching={false}
                            hoverRedraw
                            shadow={false}
                            fontFamily="inherit"
                            reverse={false}
                        />
                        <span className="splash-skip-hint">Click anywhere to enter</span>
                    </div>
                </div>
            )}

            {/* Navigation Bar */}
            <header className="navbar">
                <div className="navbar-container">
                    <div className="navbar-left">
                        <a href="#hero" className="navbar-logo">
                            <div className="logo-badge">
                                <img src={logoImg} alt="Sudhan Logo" />
                            </div>
                            <span>Sudhan</span>
                        </a>

                        <nav className="navbar-links" aria-label="Primary">
                            <a
                                href="#hero"
                                className={`navbar-link ${activeSection === 'hero' ? 'active' : ''}`}
                                aria-current={activeSection === 'hero' ? 'location' : undefined}
                            >
                                Home
                            </a>
                            <a
                                href="#about"
                                className={`navbar-link ${activeSection === 'about' ? 'active' : ''}`}
                                aria-current={activeSection === 'about' ? 'location' : undefined}
                            >
                                About
                            </a>
                            <a
                                href="#projects"
                                className={`navbar-link ${activeSection === 'projects' ? 'active' : ''}`}
                                aria-current={activeSection === 'projects' ? 'location' : undefined}
                            >
                                Projects
                            </a>
                            <a
                                href="#skills"
                                className={`navbar-link ${activeSection === 'skills' ? 'active' : ''}`}
                                aria-current={activeSection === 'skills' ? 'location' : undefined}
                            >
                                Skills
                            </a>
                            <a
                                href="#certificates"
                                className={`navbar-link ${activeSection === 'certificates' ? 'active' : ''}`}
                                aria-current={activeSection === 'certificates' ? 'location' : undefined}
                            >
                                Certificates
                            </a>
                        </nav>
                    </div>

                    <div className="navbar-actions">
                        <a
                            href={resumePdf}
                            target="_blank"
                            rel="noreferrer"
                            download="Sudharsan_Resume.pdf"
                            className="navbar-action-link"
                            title="Download and View Resume"
                        >
                            Resume
                        </a>
                        <a
                            href="./GetinTouch.html"
                            className="navbar-btn-outline"
                            title="Get in Touch"
                        >
                            Get in Touch
                        </a>

                        {/* Mobile Hamburger Toggle */}
                        <button
                            className={`navbar-mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="primary-mobile-navigation"
                            title="Toggle navigation menu"
                        >
                            <span className="toggle-bar" />
                            <span className="toggle-bar" />
                            <span className="toggle-bar" />
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Drawer */}
                <div
                    id="primary-mobile-navigation"
                    className={`navbar-mobile-menu ${mobileMenuOpen ? 'open' : ''}`}
                    aria-hidden={!mobileMenuOpen}
                    inert={!mobileMenuOpen}
                >
                    <nav className="navbar-mobile-nav" aria-label="Mobile">
                        <a
                            href="#hero"
                            className="navbar-mobile-link"
                            aria-current={activeSection === 'hero' ? 'location' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Home
                        </a>
                        <a
                            href="#about"
                            className="navbar-mobile-link"
                            aria-current={activeSection === 'about' ? 'location' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            About
                        </a>
                        <a
                            href="#projects"
                            className="navbar-mobile-link"
                            aria-current={activeSection === 'projects' ? 'location' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Projects
                        </a>
                        <a
                            href="#skills"
                            className="navbar-mobile-link"
                            aria-current={activeSection === 'skills' ? 'location' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Skills
                        </a>
                        <a
                            href="#certificates"
                            className="navbar-mobile-link"
                            aria-current={activeSection === 'certificates' ? 'location' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Certificates
                        </a>
                        <div className="navbar-mobile-divider" />
                        <a
                            href={resumePdf}
                            target="_blank"
                            rel="noreferrer"
                            download="Sudharsan_Resume.pdf"
                            className="navbar-mobile-link"
                            onClick={() => setMobileMenuOpen(false)}
                            title="Download and View Resume"
                        >
                            Resume
                        </a>
                        <a
                            href="./GetinTouch.html"
                            className="navbar-mobile-cta"
                            onClick={() => setMobileMenuOpen(false)}
                            title="Get in Touch"
                        >
                            Get in Touch
                        </a>
                    </nav>
                </div>
            </header>

            {/* Main Content: Home (Hero) & About */}
            <main>
                {/* Hero Section */}
                <section id="hero" className="hero-section" ref={heroSectionRef}>
                    {/* Vanish into small dots exit canvas */}
                    <canvas ref={heroVanishCanvasRef} className="hero-vanish-dots-canvas" aria-hidden="true" />

                    <div
                        className="hero-container"
                        style={{
                            opacity: 1 - heroExitProgress * 1.3,
                            transform: `scale(${1 - heroExitProgress * 0.08}) translateY(-${heroExitProgress * 45}px)`,
                            filter: `blur(${heroExitProgress * 5}px)`,
                        }}
                    >
                        {/* Top Announcement Pill */}
                        <div className="hero-announcement-pill">
                            <span className="announcement-dot" />
                            <span>UI/UX Designer + Frontend Developer &middot; Open to opportunities</span>
                        </div>

                        <div style={{ width: '100%', height: 'clamp(140px, 15vw, 190px)', position: 'relative' }}>
                            <TechText
                                text="We don't Think. We Do"
                                highlightWords={['Think', 'Do']}
                                highlightColor="#3D5EE1"
                                fontWeight={700}
                                fontSize={100}
                                reveal="letter"
                                dashLength={4}
                                dashGap={2}
                                specks={15}
                                intro="none"
                                introDuration={2}
                                clickKick
                                guides={false}
                                fontFamily=""
                                letterSpacing={-0.03}
                                accentColor="#3D5EE1"
                                reach={200}
                                softness={0.7}
                                lineStyle="dashed"
                                strokeWidth={1.5}
                                speed={1}
                                bounce={0.4}
                                selection
                                labels
                                color="#000000"
                                align="center"
                                draggable
                                sweep
                            />
                        </div>

                        <p className="hero-subtitle-text">
                            I turn Figma flows into responsive and user-friendly interfaces, bringing product design and frontend implementation together.
                        </p>

                        <div className="hero-cta-group">
                            <a href="#projects" className="hero-explore-btn">
                                <span>Featured Projects</span>
                            </a>
                            <a className="hero-email-link" href="mailto:sudharsan@sudhan.website">
                                Email me
                            </a>
                        </div>

                        {/* Avatar Stack & Social Proof */}
                        <div className="hero-proof-wrap">
                            <div className="hero-avatar-stack">
                                <div className="avatar-circle avatar-1">SD</div>
                                <div className="avatar-circle avatar-2">UI</div>
                                <div className="avatar-circle avatar-3">3D</div>
                            </div>
                            <span className="hero-proof-text">Design &middot; React &middot; Digital Products</span>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className="about-section">
                    {/* Section Header: — About — */}
                    <div className="about-section-header">
                        <span className="about-header-line" />
                        <h2 className="about-title">About</h2>
                        <span className="about-header-line" />
                    </div>

                    <div className="about-container">
                        {/* Left Column: 3D Character Avatar */}
                        <div className="about-visual-col">
                            <div className="about-avatar-wrapper">
                                <img
                                    src={aboutAvatarImg}
                                    alt="Product Designer & Developer 3D Character on Cloud"
                                    className="about-avatar-img"
                                    loading="lazy"
                                />
                            </div>
                        </div>

                        {/* Right Column: Narrative, Experience, and Social Actions */}
                        <div className="about-content-col">
                            {/* Professional Summary */}
                            <div className="about-block">
                                <h3 className="about-heading">Professional Summary</h3>
                                <ul
                                    ref={bulletListRef}
                                    className={`about-bullet-list ${aboutBulletsVisible ? 'animate-entry' : ''}`}
                                >
                                    {professionalSummaryBullets.map((bulletText, bIdx) => {
                                        const words = bulletText.split(' ');
                                        const bulletStartDelay = 0.05 + bIdx * 0.3;
                                        let charIndexInBullet = 0;

                                        return (
                                            <li key={bIdx} className="about-bullet-item">
                                                {words.map((word, wIdx) => {
                                                    const chars = word.split('');
                                                    return (
                                                        <span key={wIdx}>
                                                            <span className="about-bullet-word">
                                                                {chars.map((char, cIdx) => {
                                                                    const delay = bulletStartDelay + (charIndexInBullet++) * 0.007;
                                                                    return (
                                                                        <span
                                                                            key={cIdx}
                                                                            className="about-bullet-char"
                                                                            style={{ animationDelay: `${delay.toFixed(3)}s` }}
                                                                        >
                                                                            {char}
                                                                        </span>
                                                                    );
                                                                })}
                                                            </span>
                                                            {wIdx < words.length - 1 ? ' ' : ''}
                                                        </span>
                                                    );
                                                })}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Two-Column Split under Bullet List */}
                            <div className="about-split-row">
                                {/* Left Side: Roles */}
                                <div className="about-split-col about-split-left">
                                    <div className="about-roles-group">
                                        <h3 className="about-roles-heading">I can play Roles :</h3>
                                        <div className="about-roles-chips">
                                            <div className="about-role-chip">
                                                <span className="about-role-num">1</span>
                                                <span>Web / Mobile App Development</span>
                                            </div>
                                            <div className="about-role-chip">
                                                <span className="about-role-num">2</span>
                                                <span>Zoho Products</span>
                                            </div>
                                            <div className="about-role-chip">
                                                <span className="about-role-num">3</span>
                                                <span>Ui/UX Design</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Side: Social Pills */}
                                <div className="about-split-col about-split-right">
                                    <div className="about-social-group">
                                        <h3 className="about-social-heading">Connect & View Profiles</h3>
                                        <div className="about-social-pills">
                                            {/* GitHub */}
                                            <a
                                                href="https://github.com/Sudhan-2603"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-pill"
                                                title="GitHub"
                                                aria-label="GitHub"
                                            >
                                                <span className="social-icon-circle">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                                    </svg>
                                                </span>
                                            </a>

                                            {/* Dribbble */}
                                            <a
                                                href="https://dribbble.com/tsk26"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-pill"
                                                title="Dribbble"
                                                aria-label="Dribbble"
                                            >
                                                <span className="social-icon-circle">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                                        <circle cx="12" cy="12" r="10" />
                                                        <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
                                                        <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
                                                        <path d="M8.5 2.5a14.7 14.7 0 0 1 7.2 18.8" />
                                                    </svg>
                                                </span>
                                            </a>

                                            {/* Behance */}
                                            <a
                                                href="https://www.behance.net/sudharsank18"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-pill"
                                                title="Behance"
                                                aria-label="Behance"
                                            >
                                                <span className="social-icon-circle">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                        <path d="M22 7h-7v2h7V7zm1.726 10c-.442 1.297-2.029 3-4.976 3-3.411 0-5.69-2.389-5.69-6.059 0-3.692 2.321-6.041 5.6-6.041 3.511 0 5.37 2.371 5.37 5.795 0 .546-.075 1.109-.105 1.305H15.93c.12 1.636 1.488 2.441 2.825 2.441 1.258 0 2.21-.579 2.658-1.441h2.313zM15.96 13h4.72c-.104-1.282-1.02-2.141-2.345-2.141-1.396 0-2.27.846-2.375 2.141zM2 4h6.059c2.31 0 4.141.678 4.141 2.891 0 1.341-.758 2.316-1.892 2.766 1.547.45 2.392 1.688 2.392 3.238 0 2.417-1.983 3.105-4.341 3.105H2V4zm2.841 5.405h2.898c1.171 0 1.94-.486 1.94-1.441 0-.918-.75-1.396-1.94-1.396H4.841v2.837zm0 4.39h3.111c1.298 0 2.158-.555 2.158-1.575 0-1.053-.876-1.545-2.158-1.545H4.841v3.12z" />
                                                    </svg>
                                                </span>
                                            </a>

                                            {/* LeetCode */}
                                            <a
                                                href="https://leetcode.com/u/RPIXbIZxAI/"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-pill"
                                                title="LeetCode"
                                                aria-label="LeetCode"
                                            >
                                                <span className="social-icon-circle">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 4.818 3.535 5.86 5.86 0 0 0 1.026.046 5.92 5.92 0 0 0 3.298-1.248l3.966-3.705a1.378 1.378 0 0 0-1.884-2.012l-3.966 3.705a3.17 3.17 0 0 1-1.768.67 3.14 3.14 0 0 1-.55-.024 3.2 3.2 0 0 1-2.6-1.907 3.15 3.15 0 0 1-.188-.548 3.28 3.28 0 0 1-.033-1.272 3.22 3.22 0 0 1 .65-1.135l3.854-4.126 5.406-5.788A1.374 1.374 0 0 0 13.483 0z" />
                                                        <path d="M12.094 10.984a1.376 1.376 0 0 0-1.375 1.375v.003c0 .76.615 1.375 1.375 1.375h7.531a1.376 1.376 0 0 0 1.375-1.375v-.003a1.376 1.376 0 0 0-1.375-1.375h-7.531z" />
                                                        <path d="M15.406 18.062a1.376 1.376 0 0 0-1.375 1.375v.003c0 .76.615 1.375 1.375 1.375h4.219a1.376 1.376 0 0 0 1.375-1.375v-.003a1.376 1.376 0 0 0-1.375-1.375h-4.219z" />
                                                    </svg>
                                                </span>
                                            </a>

                                            {/* LinkedIn */}
                                            <a
                                                href="https://linkedin.com/in/sudharsan-k-902030322"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-pill"
                                                title="LinkedIn"
                                                aria-label="LinkedIn"
                                            >
                                                <span className="social-icon-circle">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.53 1.53 0 0 0 1.54-1.54 1.54 1.54 0 0 0-3.08 0c0 .85.69 1.54 1.54 1.54m1.37 9.74v-8.37H5.09v8.37h2.74z" />
                                                    </svg>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Under about-split-row: Resume Group & Experience Card */}
                            <div className="about-bottom-group">
                                {/* Resume Download CTA */}
                                <div className="about-resume-group about-resume-wrap">
                                    <a
                                        href={resumePdf}
                                        target="_blank"
                                        rel="noreferrer"
                                        download="Sudharsan_Resume.pdf"
                                        className="about-resume-btn"
                                        title="Download and View Resume"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                            <polyline points="7 10 12 15 17 10" />
                                            <line x1="12" y1="15" x2="12" y2="3" />
                                        </svg>
                                        <span>Download Resume</span>
                                    </a>
                                </div>

                                {/* Experience Block */}
                                <div className="about-experience-card">
                                    <h4 className="about-experience-title">Experience</h4>
                                    <p className="about-experience-desc">
                                        <span>Flinthin &mdash; CRM Intern</span>
                                        <span className="about-exp-tag">Automation</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Projects Section - Pure Horizontal Scroll Carousel with React Bits DotGrid */}
                <section
                    id="projects"
                    className="featured-work-section"
                    ref={projectsSectionRef}
                    onMouseEnter={() => setIsProjectsHovered(true)}
                    onMouseLeave={() => setIsProjectsHovered(false)}
                    onMouseMove={handleProjectsMouseMove}
                >
                    {/* Backside Depth Effects behind the moving black dots */}
                    <div
                        className="projects-dots-backside-effects"
                        aria-hidden="true"
                        style={{
                            transform: `translateX(-${(trackScrollRatio * 130).toFixed(1)}px)`,
                        }}
                    >
                        <div className="backside-depth-grid" />
                        <div className="backside-motion-wave" />
                        <div className="backside-accent-glow" />
                    </div>

                    {/* Background Dot Grid Canvas (React Bits) with Small Black Dots & Horizontal Parallax (Right-to-Left) */}
                    <div
                        className="projects-bg-canvas-wrap"
                        aria-hidden="true"
                        style={{
                            transform: `translateX(-${(trackScrollRatio * 260).toFixed(1)}px)`,
                        }}
                    >
                        <DotGrid
                            dotSize={2.5}
                            gap={24}
                            baseColor="#000000"
                            activeColor="#6b7280"
                            proximity={130}
                            shockRadius={280}
                            shockStrength={3.5}
                            swell={0.7}
                            stretch={0.4}
                            opacity={0.35}
                        />
                    </div>

                    {/* Reactive Light Grey Hover Spotlight tracking cursor */}
                    <div
                        className="projects-hover-spotlight"
                        aria-hidden="true"
                        style={{
                            opacity: isProjectsHovered ? 1 : 0,
                            background: `radial-gradient(420px circle at ${projectsMousePos.x}px ${projectsMousePos.y}px, rgba(209, 213, 219, 0.55) 0%, rgba(243, 244, 246, 0.28) 50%, transparent 75%)`,
                        }}
                    />

                    {/* Content Container */}
                    <div className="projects-content-container">
                        {/* Section Header: — Projects — */}
                        <div className="projects-section-header">
                            <span className="projects-header-line" />
                            <h2 className="projects-title">Projects</h2>
                            <span className="projects-header-line" />
                        </div>

                        <p className="projects-subtitle">
                            Selected digital products, open-source utilities, and UI systems built across design and code.
                        </p>

                        {/* Controls Bar: Hint & Navigation Arrows */}
                        <div className="projects-controls-bar">
                            <div className="projects-scroll-hint">
                                <span className="hint-dot" />
                                <span>Scroll horizontally to explore</span>
                            </div>
                            <div className="projects-nav-arrows">
                                <button
                                    type="button"
                                    className="projects-arrow-btn"
                                    onClick={() => scrollProjects('left')}
                                    aria-label="Scroll projects left"
                                    title="Previous Projects"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="19" y1="12" x2="5" y2="12" />
                                        <polyline points="12 19 5 12 12 5" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    className="projects-arrow-btn"
                                    onClick={() => scrollProjects('right')}
                                    aria-label="Scroll projects right"
                                    title="Next Projects"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Horizontal Scroll Track */}
                        <div
                            className="projects-scroll-track"
                            ref={projectsTrackRef}
                            onScroll={handleTrackScroll}
                        >
                            {/* Start Spacer so the first card centers cleanly on mobile & desktop */}
                            <div className="projects-track-start-spacer" aria-hidden="true" />

                            {PROJECTS_DATA.map((proj) => (
                                <article key={proj.id} className="project-card">
                                    {/* Banner / Visual */}
                                    <div className={`project-card-banner ${proj.id === 'project-daybit' || proj.id === 'project-day' ? 'banner-dark' : ''}`}>
                                        {proj.id === 'project-day' || proj.id === 'project-youtify' ? (
                                            <div className={`project-card-logo-wrap ${proj.id === 'project-day' ? 'banner-dark' : ''}`}>
                                                <img src={proj.image} alt={proj.title} className="project-card-logo" loading="lazy" />
                                            </div>
                                        ) : (
                                            <img
                                                src={proj.image}
                                                alt={proj.title}
                                                className={`project-card-img ${proj.id === 'project-daybit' ? 'img-contain' : ''}`}
                                                loading="lazy"
                                            />
                                        )}
                                        <span className="project-card-number">{proj.number}</span>
                                    </div>

                                    {/* Card Content */}
                                    <div className="project-card-body">
                                        <div className="project-card-meta">
                                            <span className="project-category-badge">{proj.categoryBadge}</span>
                                            <span className="project-pill-tag">{proj.pillTag}</span>
                                        </div>

                                        <h3 className="project-card-title">{proj.title}</h3>
                                        <p className="project-card-tagline">{proj.tagline}</p>

                                        <div className="project-card-specs">
                                            <span className="project-spec-chip">{proj.spec1}</span>
                                            <span className="project-spec-chip">{proj.spec2}</span>
                                        </div>

                                        <div className="project-card-actions">
                                            <a
                                                href={proj.link}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="project-view-btn"
                                            >
                                                <span>{proj.btnText}</span>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                                                </svg>
                                            </a>
                                            {proj.sourceLink && (
                                                <a
                                                    href={proj.sourceLink}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="project-source-btn"
                                                    aria-label={`View ${proj.title} source code on GitHub`}
                                                    title="Source Code"
                                                >
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                                    </svg>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}
                            {/* End Spacer so the last card scrolls cleanly into the exact horizontal center */}
                            <div className="projects-track-end-spacer" aria-hidden="true" />
                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section id="skills" className="skills-section" ref={skillsRef}>
                    <div className="skills-wrapper">
                        {/* Section Header: — Skills — */}
                        <div className="skills-section-header">
                            <span className="skills-header-line" />
                            <h2 className="skills-section-title">Skills</h2>
                            <span className="skills-header-line" />
                        </div>

                        <div className="skills-container">
                            {/* Header Column */}
                            <div className="skills-content-col">
                                <h3 className="skills-main-title">
                                    Available for <br />
                                    new opportunities
                                </h3>
                                <p className="skills-main-subtitle">
                                    let&apos;s craft something great together.
                                </p>
                                <a
                                    href="mailto:Sudharsan@sudhan.website"
                                    className="skills-hire-btn"
                                    title="Hire Now - Send an Email"
                                >
                                    <span>Hire Now</span>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </a>
                            </div>

                            {/* Icons Only Grid with Hover Tooltip */}
                            <div className={`skills-icons-grid ${isSkillsVisible ? 'animate-entry' : ''}`}>
                                {ALL_SKILLS.map((skill, index) => (
                                    <div
                                        key={skill.id}
                                        className="skill-tile"
                                        style={{ '--i': index }}
                                        aria-label={skill.name}
                                    >
                                        {skill.icon}
                                        <span className="skill-tile-tooltip">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Certificates Section */}
                <CertificatesSection />
            </main>

            {/* Interactive Footer with Light Lines to Corners */}
            <InteractiveContactFooter />
        </div>
    );
}
