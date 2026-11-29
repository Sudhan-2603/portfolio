import { useState, useEffect, useMemo, useCallback, useRef } from 'react';

// Certificate image assets
import figmaImg from '../../assets/certificate/Figma.jpg';
import samsungImg from '../../assets/certificate/samsung.jpeg';
import crmImg from '../../assets/certificate/CRM.jpeg';
import crmUiImg from '../../assets/certificate/CRMUI.jpeg';
import adobeImg from '../../assets/certificate/Adobe .jpeg';
import hack2skillsImg from '../../assets/certificate/Hack2skills.jpeg';

// Certificate PDF assets
import dbmsPdf from '../../assets/certificate/DBMS.pdf';
import unstopFigmaPdf from '../../assets/certificate/unstop-figma.pdf';
import html5Pdf from '../../assets/certificate/HTML5.pdf';
import cssPdf from '../../assets/certificate/CSS.pdf';
import jsPdf from '../../assets/certificate/JAVASCRIPT.pdf';
import rbiPdf from '../../assets/certificate/RBI QUIZ certificate.pdf';
import sudhanPdf from '../../assets/certificate/24104070 Sudharsan.pdf';

const CERTIFICATES = [
    {
        id: 'figma',
        number: '01',
        title: 'Figma UI/UX Design',
        issuer: 'Figma Academy',
        category: 'design',
        categoryLabel: 'UI/UX Design',
        tag: 'Design Systems & Prototyping',
        isImage: true,
        file: figmaImg,
        accentColor: '#A259FF',
    },
    {
        id: 'adobe',
        number: '02',
        title: 'Adobe Creative Suite',
        issuer: 'Adobe',
        category: 'design',
        categoryLabel: 'Visual Design',
        tag: 'Vector Graphics & Digital Layouts',
        isImage: true,
        file: adobeImg,
        accentColor: '#DC2626',
    },
    {
        id: 'unstop-figma',
        number: '03',
        title: 'Certificate of Excellence — Figma',
        issuer: 'Unstop',
        category: 'design',
        categoryLabel: 'Design Championship',
        tag: 'National UI/UX Design Championship',
        isImage: false,
        file: unstopFigmaPdf,
        accentColor: '#8B5CF6',
    },
    {
        id: 'dbms',
        number: '04',
        title: 'Oracle Database Design',
        issuer: 'Oracle Academy',
        category: 'dev',
        categoryLabel: 'Database Management',
        tag: 'Relational Schema & SQL Architecture',
        isImage: false,
        file: dbmsPdf,
        accentColor: '#E11D48',
    },
    {
        id: 'html5',
        number: '05',
        title: 'HTML5 Web Architecture',
        issuer: 'Web Standards Org',
        category: 'dev',
        categoryLabel: 'Web Tech',
        tag: 'Semantic DOM, A11y & Web Architecture',
        isImage: false,
        file: html5Pdf,
        accentColor: '#F97316',
    },
    {
        id: 'css',
        number: '06',
        title: 'CSS3 Modern Styling & Grid',
        issuer: 'Web Standards Org',
        category: 'dev',
        categoryLabel: 'Frontend Styling',
        tag: 'Flexbox, CSS Grid Systems & Keyframes',
        isImage: false,
        file: cssPdf,
        accentColor: '#3B82F6',
    },
    {
        id: 'javascript',
        number: '07',
        title: 'JavaScript ES6+ Engineering',
        issuer: 'Software Engineering Org',
        category: 'dev',
        categoryLabel: 'Programming',
        tag: 'Async/Await, Functional Paradigms & DOM',
        isImage: false,
        file: jsPdf,
        accentColor: '#EAB308',
    },
    {
        id: 'sudhan',
        number: '08',
        title: 'Technical Certification: CSE',
        issuer: 'Academic & Tech Institutions',
        category: 'dev',
        categoryLabel: 'Computer Science',
        tag: 'Full-Stack Development & CSE Distinction',
        isImage: false,
        file: sudhanPdf,
        accentColor: '#6366F1',
    },
    {
        id: 'samsung',
        number: '09',
        title: 'Samsung Innovation Campus',
        issuer: 'Samsung Electronics',
        category: 'cloud',
        categoryLabel: 'AI & Emerging Tech',
        tag: 'Artificial Intelligence & Future Tech',
        isImage: true,
        file: samsungImg,
        accentColor: '#0284C7',
    },
    {
        id: 'crm',
        number: '10',
        title: 'Zoho CRM Developer',
        issuer: 'Zoho Corporation',
        category: 'cloud',
        categoryLabel: 'Cloud CRM',
        tag: 'Automation, Workflows & Deluge Scripts',
        isImage: true,
        file: crmImg,
        accentColor: '#EA580C',
    },
    {
        id: 'crmui',
        number: '11',
        title: 'CRM UI Architecture',
        issuer: 'Zoho Ecosystem',
        category: 'cloud',
        categoryLabel: 'Enterprise UI',
        tag: 'Client Portals & Custom Interfaces',
        isImage: true,
        file: crmUiImg,
        accentColor: '#2563EB',
    },
    {
        id: 'hack2skills',
        number: '12',
        title: 'Hack2skill National Hackathon',
        issuer: 'Hack2skill',
        category: 'competition',
        categoryLabel: 'Hackathon Laureate',
        tag: 'Rapid Prototyping & MVP Sprint',
        isImage: true,
        file: hack2skillsImg,
        accentColor: '#059669',
    },
    {
        id: 'rbi',
        number: '13',
        title: 'RBI 90 National Quiz',
        issuer: 'Reserve Bank of India',
        category: 'competition',
        categoryLabel: 'National Competition',
        tag: 'Financial Systems & National Economy',
        isImage: false,
        file: rbiPdf,
        accentColor: '#10B981',
    },
];

// All Certificates category removed. Only 4 distinct categories:
const CATEGORIES = [
    { key: 'design', label: 'UI/UX & Design', shortLabel: 'UI/UX Design', num: '01' },
    { key: 'dev', label: 'Web & Programming', shortLabel: 'Development', num: '02' },
    { key: 'cloud', label: 'Cloud & AI', shortLabel: 'Cloud & AI', num: '03' },
    { key: 'competition', label: 'Hackathons & Awards', shortLabel: 'Competitions', num: '04' },
];

export default function CertificatesSection() {
    const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
    const [mobileCardIndex, setMobileCardIndex] = useState(0);
    const [cardAnimDirection, setCardAnimDirection] = useState('idle'); // 'exit-down', 'enter-up', 'idle'
    const [selectedCert, setSelectedCert] = useState(null);

    const horizontalTrackRef = useRef(null);
    const mobileTrackRef = useRef(null);
    const leftRailRef = useRef(null);
    const lastWheelTime = useRef(0);

    const currentCategory = CATEGORIES[activeCategoryIndex] || CATEGORIES[0];

    const currentCategoryCards = useMemo(() => {
        return CERTIFICATES.filter((cert) => cert.category === currentCategory.key);
    }, [currentCategory.key]);

    // When category changes, reset desktop & mobile horizontal track scroll
    useEffect(() => {
        if (horizontalTrackRef.current) {
            horizontalTrackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
        if (mobileTrackRef.current) {
            mobileTrackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
        setMobileCardIndex(0);
    }, [activeCategoryIndex]);

    // Desktop Vertical Scroll over Left Rail changes category
    const handleRailWheel = useCallback((e) => {
        const now = performance.now();
        if (now - lastWheelTime.current < 280) return;

        if (Math.abs(e.deltaY) > 20) {
            e.preventDefault();
            lastWheelTime.current = now;
            if (e.deltaY > 0) {
                // Scroll down -> Next category
                setActiveCategoryIndex((prev) => (prev + 1) % CATEGORIES.length);
            } else {
                // Scroll up -> Previous category
                setActiveCategoryIndex((prev) => (prev - 1 + CATEGORIES.length) % CATEGORIES.length);
            }
        }
    }, []);

    // Desktop horizontal track navigation buttons
    const scrollHorizontal = (direction) => {
        if (!horizontalTrackRef.current) return;
        const scrollAmount = 370;
        horizontalTrackRef.current.scrollBy({
            left: direction === 'next' ? scrollAmount : -scrollAmount,
            behavior: 'smooth',
        });
    };

    // Mobile horizontal track scroll navigation
    const scrollMobileHorizontal = (direction) => {
        if (!mobileTrackRef.current) return;
        const cardEl = mobileTrackRef.current.querySelector('.cert-card');
        const cardWidth = cardEl ? cardEl.offsetWidth : 280;
        const scrollAmount = cardWidth + 16;
        mobileTrackRef.current.scrollBy({
            left: direction === 'next' ? scrollAmount : -scrollAmount,
            behavior: 'smooth',
        });
    };

    const handleMobileScroll = (e) => {
        const track = e.currentTarget;
        const cardEl = track.querySelector('.cert-card');
        const cardWidth = cardEl ? cardEl.offsetWidth : 280;
        const gap = 16;
        const scrollLeft = track.scrollLeft;
        const newIndex = Math.min(
            Math.max(0, Math.round(scrollLeft / (cardWidth + gap))),
            currentCategoryCards.length - 1
        );
        setMobileCardIndex(newIndex);
    };

    // Keyboard navigation and modal escape handling
    const handleKeyDown = useCallback(
        (e) => {
            if (e.key === 'Escape') {
                setSelectedCert(null);
            } else if (selectedCert) {
                const currentIndex = CERTIFICATES.findIndex((c) => c.id === selectedCert.id);
                if (currentIndex === -1) return;
                if (e.key === 'ArrowRight' && currentIndex < CERTIFICATES.length - 1) {
                    setSelectedCert(CERTIFICATES[currentIndex + 1]);
                } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
                    setSelectedCert(CERTIFICATES[currentIndex - 1]);
                }
            }
        },
        [selectedCert]
    );

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    // Lock background scroll when modal is open
    useEffect(() => {
        if (selectedCert) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [selectedCert]);

    const activeModalIndex = selectedCert ? CERTIFICATES.findIndex((c) => c.id === selectedCert.id) : -1;
    const currentMobileCard = currentCategoryCards[mobileCardIndex] || currentCategoryCards[0];

    return (
        <section id="certificates" className="certificates-section">
            <div className="certificates-wrapper">
                {/* Section Header: — Certificates — */}
                <div className="certificates-section-header">
                    <span className="certificates-header-line" />
                    <h2 className="certificates-section-title">Certificates</h2>
                    <span className="certificates-header-line" />
                </div>

                <p className="certificates-section-desc">
                    Verified credentials, hackathon laurels & certified competencies
                </p>

                {/* ==============================================================
                    MOBILE VIEW (max-width: 900px)
                    Horizontal scroll with Prev/Next buttons on top side
                   ============================================================== */}
                <div className="cert-mobile-view">
                    {/* Filter Bar under certificates-section-desc */}
                    <div className="cert-mobile-filter-bar">
                        <div className="cert-mobile-filter-info">
                            <span className="cert-mobile-filter-num">{currentCategory.num}</span>
                            <span className="cert-mobile-filter-name">{currentCategory.label}</span>
                            <span className="cert-mobile-filter-count">({currentCategoryCards.length})</span>
                        </div>

                        {/* Interactive Pagination Dots */}
                        <div className="cert-mobile-dots" role="tablist" aria-label="Certificate categories">
                            {CATEGORIES.map((cat, idx) => (
                                <button
                                    key={cat.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeCategoryIndex === idx}
                                    aria-label={`Filter by ${cat.label}`}
                                    className={`cert-mobile-dot ${activeCategoryIndex === idx ? 'active' : ''}`}
                                    onClick={() => {
                                        setActiveCategoryIndex(idx);
                                        setMobileCardIndex(0);
                                    }}
                                >
                                    <span className="cert-dot-inner" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Top Side Navigation Controls for Mobile */}
                    <div className="cert-mobile-top-controls">
                        <div className="cert-mobile-counter">
                            <span className="cert-counter-current">{mobileCardIndex + 1}</span>
                            <span className="cert-counter-sep">/</span>
                            <span className="cert-counter-total">{currentCategoryCards.length}</span>
                            <span className="cert-counter-text">Certificates</span>
                        </div>

                        <div className="cert-mobile-arrow-group">
                            <button
                                type="button"
                                className="cert-mobile-top-btn prev"
                                onClick={() => scrollMobileHorizontal('prev')}
                                disabled={mobileCardIndex === 0}
                                aria-label="Previous certificate"
                                title="Previous certificate"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                                <span>Prev</span>
                            </button>
                            <button
                                type="button"
                                className="cert-mobile-top-btn next"
                                onClick={() => scrollMobileHorizontal('next')}
                                disabled={mobileCardIndex >= currentCategoryCards.length - 1}
                                aria-label="Next certificate"
                                title="Next certificate"
                            >
                                <span>Next</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Horizontal Cards Track */}
                    <div
                        className="cert-mobile-horizontal-track"
                        ref={mobileTrackRef}
                        onScroll={handleMobileScroll}
                    >
                        {currentCategoryCards.map((cert) => (
                            <article
                                key={cert.id}
                                className="cert-card mobile-horizontal-card"
                                onClick={() => setSelectedCert(cert)}
                            >
                                <div className="cert-card-banner">
                                    {cert.isImage ? (
                                        <div className="cert-banner-img-wrap">
                                            <img
                                                src={cert.file}
                                                alt={cert.title}
                                                loading="lazy"
                                                className="cert-banner-img"
                                            />
                                            <div className="cert-banner-hover-overlay">
                                                <span className="cert-hover-icon">
                                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <circle cx="11" cy="11" r="8" />
                                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                                    </svg>
                                                </span>
                                                <span className="cert-hover-text">Tap to Preview</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="cert-banner-pdf-wrap">
                                            <div className="cert-pdf-watermark">
                                                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                    <polyline points="14 2 14 8 20 8" />
                                                </svg>
                                            </div>
                                            <div className="cert-pdf-content">
                                                <span className="cert-pdf-badge">PDF Credential</span>
                                                <div className="cert-pdf-title-preview">{cert.title}</div>
                                                <span className="cert-pdf-recipient">Recipient: Sudharsan K</span>
                                            </div>
                                            <div className="cert-banner-hover-overlay">
                                                <span className="cert-hover-icon">
                                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <circle cx="11" cy="11" r="8" />
                                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                                    </svg>
                                                </span>
                                                <span className="cert-hover-text">Tap to Preview</span>
                                            </div>
                                        </div>
                                    )}

                                    <div className="cert-card-badge-row">
                                        <span className="cert-issuer-pill" style={{ color: cert.accentColor }}>
                                            {cert.issuer}
                                        </span>
                                        <span className="cert-format-badge">
                                            {cert.isImage ? 'IMAGE' : 'PDF'}
                                        </span>
                                    </div>
                                </div>

                                <div className="cert-card-body">
                                    <div className="cert-card-meta">
                                        <span className="cert-card-num">{cert.number}</span>
                                        <span className="cert-category-text">{cert.categoryLabel}</span>
                                    </div>

                                    <h3 className="cert-card-title">{cert.title}</h3>
                                    <p className="cert-card-tag">{cert.tag}</p>

                                    <div className="cert-card-actions">
                                        <button
                                            type="button"
                                            className="cert-btn-preview"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedCert(cert);
                                            }}
                                        >
                                            <span>View Full</span>
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        </button>

                                        <a
                                            href={cert.file}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="cert-btn-external"
                                            onClick={(e) => e.stopPropagation()}
                                            title="Open Original File"
                                        >
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                                <polyline points="15 3 21 3 21 9" />
                                                <line x1="10" y1="14" x2="21" y2="3" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="cert-mobile-swipe-hint">
                        <span>Swipe horizontally ↔ to explore certificates</span>
                    </div>
                </div>

                {/* ==============================================================
                    DESKTOP VIEW (min-width: 901px)
                    Left side vertical filter rail + Right side horizontal track
                   ============================================================== */}
                <div className="cert-desktop-layout">
                    {/* Left Column: Vertical Filter Rail */}
                    <aside
                        className="cert-vertical-nav"
                        ref={leftRailRef}
                        onWheel={handleRailWheel}
                        role="tablist"
                        aria-label="Certificates category filters"
                    >
                        <div className="cert-rail-header">
                            <span className="cert-rail-label">Categories</span>
                            <span className="cert-rail-hint-badge">Scroll ↕</span>
                        </div>

                        <div className="cert-rail-buttons">
                            {CATEGORIES.map((cat, idx) => {
                                const count = CERTIFICATES.filter((c) => c.category === cat.key).length;
                                const isActive = activeCategoryIndex === idx;

                                return (
                                    <button
                                        key={cat.key}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        className={`cert-rail-btn ${isActive ? 'active' : ''}`}
                                        onClick={() => setActiveCategoryIndex(idx)}
                                    >
                                        <span className="cert-rail-num">{cat.num}</span>
                                        <span className="cert-rail-name">{cat.label}</span>
                                        <span className="cert-rail-count">{count}</span>
                                        {isActive && <span className="cert-rail-active-glow" />}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Visual Helper: Vertical Scroll Hint */}
                        <div className="cert-rail-scroll-helper">
                            <div className="cert-mouse-icon">
                                <div className="cert-mouse-wheel" />
                            </div>
                            <span className="cert-helper-text">
                                Scroll vertically over here to switch categories
                            </span>
                        </div>
                    </aside>

                    {/* Right Column: Horizontal Scroll Stage for Certifications */}
                    <div className="cert-horizontal-stage">
                        {/* Stage Top Bar with Active Category & Horizontal Nav Controls */}
                        <div className="cert-stage-topbar">
                            <div className="cert-stage-heading">
                                <h3 className="cert-stage-title">{currentCategory.label}</h3>
                                <span className="cert-stage-badge">
                                    {currentCategoryCards.length} {currentCategoryCards.length === 1 ? 'Certificate' : 'Certificates'}
                                </span>
                            </div>

                            <div className="cert-stage-controls">
                                <span className="cert-scroll-horizontal-hint">Scroll horizontally ↔</span>
                                <button
                                    type="button"
                                    className="cert-scroll-btn"
                                    onClick={() => scrollHorizontal('prev')}
                                    title="Scroll left"
                                    aria-label="Scroll left"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="15 18 9 12 15 6" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    className="cert-scroll-btn"
                                    onClick={() => scrollHorizontal('next')}
                                    title="Scroll right"
                                    aria-label="Scroll right"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Horizontal Track holding the certification cards */}
                        <div
                            className="cert-horizontal-track"
                            ref={horizontalTrackRef}
                        >
                            {currentCategoryCards.map((cert) => (
                                <article
                                    key={cert.id}
                                    className="cert-card horizontal-card"
                                    onClick={() => setSelectedCert(cert)}
                                >
                                    <div className="cert-card-banner">
                                        {cert.isImage ? (
                                            <div className="cert-banner-img-wrap">
                                                <img
                                                    src={cert.file}
                                                    alt={cert.title}
                                                    loading="lazy"
                                                    className="cert-banner-img"
                                                />
                                                <div className="cert-banner-hover-overlay">
                                                    <span className="cert-hover-icon">
                                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                            <circle cx="11" cy="11" r="8" />
                                                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                                        </svg>
                                                    </span>
                                                    <span className="cert-hover-text">Preview Certificate</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="cert-banner-pdf-wrap">
                                                <div className="cert-pdf-watermark">
                                                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                        <polyline points="14 2 14 8 20 8" />
                                                    </svg>
                                                </div>
                                                <div className="cert-pdf-content">
                                                    <span className="cert-pdf-badge">PDF Credential</span>
                                                    <div className="cert-pdf-title-preview">{cert.title}</div>
                                                    <span className="cert-pdf-recipient">Recipient: Sudharsan K</span>
                                                </div>
                                                <div className="cert-banner-hover-overlay">
                                                    <span className="cert-hover-icon">
                                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                            <circle cx="11" cy="11" r="8" />
                                                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                                        </svg>
                                                    </span>
                                                    <span className="cert-hover-text">Preview Document</span>
                                                </div>
                                            </div>
                                        )}

                                        <div className="cert-card-badge-row">
                                            <span className="cert-issuer-pill" style={{ color: cert.accentColor }}>
                                                {cert.issuer}
                                            </span>
                                            <span className="cert-format-badge">
                                                {cert.isImage ? 'IMAGE' : 'PDF'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="cert-card-body">
                                        <div className="cert-card-meta">
                                            <span className="cert-card-num">{cert.number}</span>
                                            <span className="cert-category-text">{cert.categoryLabel}</span>
                                        </div>

                                        <h4 className="cert-card-title">{cert.title}</h4>
                                        <p className="cert-card-tag">{cert.tag}</p>

                                        <div className="cert-card-actions">
                                            <button
                                                type="button"
                                                className="cert-btn-preview"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedCert(cert);
                                                }}
                                                title="Preview Certificate"
                                            >
                                                <span>Preview</span>
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                            </button>

                                            <a
                                                href={cert.file}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="cert-btn-external"
                                                onClick={(e) => e.stopPropagation()}
                                                title="Open Original File"
                                            >
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                                    <polyline points="15 3 21 3 21 9" />
                                                    <line x1="10" y1="14" x2="21" y2="3" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedCert && (
                <div
                    className="cert-modal-backdrop"
                    onClick={() => setSelectedCert(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="cert-modal-title"
                >
                    <div
                        className="cert-modal-dialog"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="cert-modal-header">
                            <div className="cert-modal-header-info">
                                <span className="cert-modal-issuer-pill" style={{ color: selectedCert.accentColor }}>
                                    {selectedCert.issuer}
                                </span>
                                <h3 id="cert-modal-title" className="cert-modal-title">
                                    {selectedCert.title}
                                </h3>
                                <span className="cert-modal-tagline">{selectedCert.tag}</span>
                            </div>

                            <div className="cert-modal-header-actions">
                                <a
                                    href={selectedCert.file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download={selectedCert.title}
                                    className="cert-modal-action-btn"
                                    title="Open / Download Full File"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1="10" y1="14" x2="21" y2="3" />
                                    </svg>
                                    <span>Open Full</span>
                                </a>

                                <button
                                    type="button"
                                    className="cert-modal-close-btn"
                                    onClick={() => setSelectedCert(null)}
                                    aria-label="Close Preview"
                                    title="Close (Esc)"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="cert-modal-viewer">
                            {selectedCert.isImage ? (
                                <div className="cert-modal-img-container">
                                    <img
                                        src={selectedCert.file}
                                        alt={selectedCert.title}
                                        className="cert-modal-full-img"
                                    />
                                </div>
                            ) : (
                                <div className="cert-modal-pdf-container">
                                    <object
                                        data={selectedCert.file}
                                        type="application/pdf"
                                        className="cert-modal-pdf-frame"
                                    >
                                        <div className="cert-pdf-fallback">
                                            <p>Previewing PDF document requires an external viewer.</p>
                                            <a
                                                href={selectedCert.file}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="cert-btn-preview"
                                            >
                                                Open PDF Document
                                            </a>
                                        </div>
                                    </object>
                                </div>
                            )}

                            {activeModalIndex > 0 && (
                                <button
                                    type="button"
                                    className="cert-modal-nav-btn prev"
                                    onClick={() => setSelectedCert(CERTIFICATES[activeModalIndex - 1])}
                                    title="Previous Certificate"
                                    aria-label="Previous Certificate"
                                >
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="15 18 9 12 15 6" />
                                    </svg>
                                </button>
                            )}

                            {activeModalIndex < CERTIFICATES.length - 1 && (
                                <button
                                    type="button"
                                    className="cert-modal-nav-btn next"
                                    onClick={() => setSelectedCert(CERTIFICATES[activeModalIndex + 1])}
                                    title="Next Certificate"
                                    aria-label="Next Certificate"
                                >
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                            )}
                        </div>

                        <div className="cert-modal-footer">
                            <span className="cert-modal-index">
                                {activeModalIndex + 1} of {CERTIFICATES.length}
                            </span>
                            <span className="cert-modal-instruction">
                                Use Arrow Keys ← → to navigate &middot; Esc to close
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
