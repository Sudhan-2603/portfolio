import { useState, useRef, useEffect } from 'react';
import './InteractiveContactFooter.css';

const EMAIL_ADDRESS = 'sudharsan@sudhan.website';

export default function InteractiveContactFooter() {
    const [isVanishing, setIsVanishing] = useState(false);
    const [isBtnHovered, setIsBtnHovered] = useState(false);
    const [copied, setCopied] = useState(false);
    const [cursorPos, setCursorPos] = useState({ x: 50, y: 50, active: false });
    const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });
    const [ripples, setRipples] = useState([]);

    const footerRef = useRef(null);
    const btnRef = useRef(null);
    const timeoutRef = useRef(null);
    const copyTimeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
        };
    }, []);

    const handleFooterMouseMove = (e) => {
        if (!footerRef.current) return;
        const rect = footerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setCursorPos({ x, y, active: true });
    };

    const handleFooterMouseLeave = () => {
        setCursorPos((prev) => ({ ...prev, active: false }));
    };

    const handleBtnMouseMove = (e) => {
        if (!btnRef.current) return;
        const rect = btnRef.current.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        setBtnOffset({ x: relX * 0.18, y: relY * 0.25 });
    };

    const handleBtnMouseLeave = () => {
        setIsBtnHovered(false);
        setBtnOffset({ x: 0, y: 0 });
    };

    const handleCenterClick = (e) => {
        if (isVanishing) return;

        // Spawn click ripple at pointer coordinates inside button
        if (btnRef.current) {
            const rect = btnRef.current.getBoundingClientRect();
            const id = Date.now();
            setRipples((prev) => [
                ...prev,
                { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
            ]);
            setTimeout(() => {
                setRipples((prev) => prev.filter((r) => r.id !== id));
            }, 600);
        }

        setIsVanishing(true);

        // Allow curved lines to vanish smoothly before opening email client
        timeoutRef.current = setTimeout(() => {
            window.location.href = `mailto:${EMAIL_ADDRESS}`;
            setIsVanishing(false);
        }, 440);
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL_ADDRESS);
            setCopied(true);
            if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
            copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${EMAIL_ADDRESS}`;
        }
    };

    return (
        <footer
            ref={footerRef}
            className="interactive-contact-footer"
            id="footer"
            onMouseMove={handleFooterMouseMove}
            onMouseLeave={handleFooterMouseLeave}
        >
            {/* Animated Moving Background Layers + Cursor Spotlight */}
            <div className="footer-animated-bg" aria-hidden="true">
                <div className="footer-moving-aura" />
                <div className="footer-radial-glow moving-glow-1" />
                <div className="footer-radial-glow moving-glow-2" />
                <div className="footer-moving-grid" />
                <div
                    className={`footer-cursor-spotlight ${cursorPos.active ? 'active' : ''}`}
                    style={{
                        background: `radial-gradient(380px circle at ${cursorPos.x}% ${cursorPos.y}%, rgba(59, 130, 246, 0.14), rgba(147, 197, 253, 0.05) 45%, transparent 75%)`,
                    }}
                />
            </div>

            {/* Thin Curved Connecting Lines attached right into the Get in Touch button */}
            <svg
                className={`footer-light-lines-svg ${isVanishing ? 'vanishing' : ''} ${isBtnHovered ? 'energized' : ''}`}
                aria-hidden="true"
                preserveAspectRatio="none"
                viewBox="0 0 100 100"
            >
                <defs>
                    <linearGradient id="curveGradLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.75" />
                        <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.88" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="curveGradRight" x1="100%" y1="0%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.75" />
                        <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.88" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="curveGradMid" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.5" />
                        <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.75" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.95" />
                    </linearGradient>
                </defs>

                {/* Left Side Curved Lines connecting into button flank (x: 38, y: 50) */}
                <path
                    id="beam-tl"
                    d="M 0,0 C 20,0 22,50 38,50"
                    fill="none"
                    stroke="url(#curveGradLeft)"
                    vectorEffect="non-scaling-stroke"
                    className="beam-curve curve-tl"
                />
                <path
                    id="beam-bl"
                    d="M 0,100 C 20,100 22,50 38,50"
                    fill="none"
                    stroke="url(#curveGradLeft)"
                    vectorEffect="non-scaling-stroke"
                    className="beam-curve curve-bl"
                />
                <path
                    id="beam-ml"
                    d="M 0,50 C 16,50 24,50 38,50"
                    fill="none"
                    stroke="url(#curveGradMid)"
                    vectorEffect="non-scaling-stroke"
                    className="beam-curve curve-ml"
                />

                {/* Right Side Curved Lines connecting into button flank (x: 62, y: 50) */}
                <path
                    id="beam-tr"
                    d="M 100,0 C 80,0 78,50 62,50"
                    fill="none"
                    stroke="url(#curveGradRight)"
                    vectorEffect="non-scaling-stroke"
                    className="beam-curve curve-tr"
                />
                <path
                    id="beam-br"
                    d="M 100,100 C 80,100 78,50 62,50"
                    fill="none"
                    stroke="url(#curveGradRight)"
                    vectorEffect="non-scaling-stroke"
                    className="beam-curve curve-br"
                />
                <path
                    id="beam-mr"
                    d="M 100,50 C 84,50 76,50 62,50"
                    fill="none"
                    stroke="url(#curveGradMid)"
                    vectorEffect="non-scaling-stroke"
                    className="beam-curve curve-mr"
                />

                {/* Traveling Energy Pulses flowing along curves into the button */}
                <circle r="0.65" fill="#60a5fa" className="beam-pulse">
                    <animateMotion dur="3.4s" repeatCount="indefinite" path="M 0,0 C 20,0 22,50 38,50" />
                </circle>
                <circle r="0.65" fill="#60a5fa" className="beam-pulse">
                    <animateMotion dur="3.8s" begin="1.1s" repeatCount="indefinite" path="M 0,100 C 20,100 22,50 38,50" />
                </circle>
                <circle r="0.65" fill="#60a5fa" className="beam-pulse">
                    <animateMotion dur="3.2s" begin="0.5s" repeatCount="indefinite" path="M 100,0 C 80,0 78,50 62,50" />
                </circle>
                <circle r="0.65" fill="#60a5fa" className="beam-pulse">
                    <animateMotion dur="3.6s" begin="1.8s" repeatCount="indefinite" path="M 100,100 C 80,100 78,50 62,50" />
                </circle>

                {/* Pulsing connection anchor points right at button edges */}
                <circle cx="38" cy="50" r="1.2" fill="#2563eb" className="curve-anchor-dot" />
                <circle cx="62" cy="50" r="1.2" fill="#2563eb" className="curve-anchor-dot" />
            </svg>

            {/* Center Contact Button Stage */}
            <div className="footer-center-stage">
                <div className="footer-status-badge">
                    <span className="status-pulse-dot" />
                    <span>Available for new projects</span>
                </div>

                <span className="footer-stage-tagline">Ready to create something remarkable?</span>

                <button
                    ref={btnRef}
                    type="button"
                    className={`footer-center-contact-btn ${isVanishing ? 'vanishing' : ''}`}
                    onClick={handleCenterClick}
                    onMouseEnter={() => setIsBtnHovered(true)}
                    onMouseMove={handleBtnMouseMove}
                    onMouseLeave={handleBtnMouseLeave}
                    style={{
                        transform: isVanishing
                            ? 'scale(1.1)'
                            : `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`,
                    }}
                    title="Send Email to Sudharsan"
                    aria-label="Send Email to Sudharsan"
                >
                    <span className="btn-shimmer-sweep" aria-hidden="true" />
                    <span className="btn-glow-halo" aria-hidden="true" />
                    {ripples.map((r) => (
                        <span
                            key={r.id}
                            className="btn-click-ripple"
                            style={{ left: r.x, top: r.y }}
                        />
                    ))}
                    <span className="btn-text" href="./GetinTouch.html">Get in Touch</span>
                </button>

                {/* Social Media Quicklinks */}
                <div className="footer-quicklinks-section">
                    <span className="footer-quicklinks-label">Quicklinks</span>
                    <div className="footer-quicklinks-grid">
                        <a
                            href="https://github.com/Sudhan-2603"
                            target="_blank"
                            rel="noreferrer"
                            className="footer-quicklink-pill quicklink-github"
                            title="Visit Sudharsan's GitHub"
                        >
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                            </svg>
                            <span>GitHub</span>
                        </a>

                        <a
                            href="https://linkedin.com/in/sudharsan-k-902030322"
                            target="_blank"
                            rel="noreferrer"
                            className="footer-quicklink-pill quicklink-linkedin"
                            title="Connect on LinkedIn"
                        >
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.49 1.49 0 1 0 0-2.98 1.49 1.49 0 0 0 0 2.98zM5.07 18.5h2.78v-8.37H5.07v8.37z" />
                            </svg>
                            <span>LinkedIn</span>
                        </a>

                        <a
                            href="https://www.behance.net/sudharsank18"
                            target="_blank"
                            rel="noreferrer"
                            className="footer-quicklink-pill quicklink-behance"
                            title="View Behance Portfolio"
                        >
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.171 3-3.455 0-5.555-2.261-5.555-5.542 0-3.299 2.18-5.458 5.405-5.458 3.447 0 5.179 2.296 4.981 5.775h-7.697c.071 1.636 1.181 2.57 2.768 2.57 1.369 0 2.115-.652 2.457-1.345h2.812zm-5.083-4.525c-.047-1.125-.794-1.875-2.073-1.875-1.258 0-2.039.771-2.148 1.875h4.221zm-11.643-7.475h-7v14h7.241c2.817 0 4.759-1.469 4.759-4.223 0-1.543-.787-2.744-2.062-3.344 1.047-.57 1.627-1.614 1.627-2.825 0-2.316-1.782-3.608-4.565-3.608zm-4.241 2.651h3.33c1.173 0 1.947.531 1.947 1.479 0 .979-.774 1.542-1.947 1.542h-3.33v-3.021zm3.623 8.706h-3.623v-3.385h3.623c1.295 0 2.146.615 2.146 1.688 0 1.115-.851 1.697-2.146 1.697z" />
                            </svg>
                            <span>Behance</span>
                        </a>

                        <a
                            href="https://dribbble.com/tsk26"
                            target="_blank"
                            rel="noreferrer"
                            className="footer-quicklink-pill quicklink-dribbble"
                            title="Explore Dribbble Shots"
                        >
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 0 1 1.93 5.322 15.228 15.228 0 0 0-4.787-.77c-.307 0-.612.013-.913.04a20.89 20.89 0 0 0-1.41-3.003c2.25-1.028 4.093-1.49 5.18-1.589zm-6.605-2.61c2.04 0 3.916.72 5.39 1.92-.99.11-2.67.58-4.8 1.56-1.03-1.89-2.19-3.53-2.35-3.75.56-.18 1.15-.28 1.76-.28zm-3.83 1.05c.14.19 1.28 1.78 2.32 3.66-2.95 1.1-6.17 1.7-6.52 1.76a8.513 8.513 0 0 1 4.2-5.42zm-4.63 7.35c.48-.09 3.39-.63 6.17-1.66.36.72.69 1.46.99 2.22-3.32 1.02-6.12 3.28-6.31 3.44a8.497 8.497 0 0 1-.85-4zm7.98 9.07c-1.92 0-3.69-.64-5.12-1.72.2-.21 2.66-2.16 5.86-3.15 1.05 2.76 1.51 5.17 1.55 5.4-.73.31-1.5.47-2.29.47zm3.87-1.12c-.05-.28-.51-2.6-1.52-5.28.27-.03.54-.04.81-.04 1.79 0 3.73.47 4.79.82a8.523 8.523 0 0 1-4.08 4.5z" />
                            </svg>
                            <span>Dribbble</span>
                        </a>

                        <a
                            href={`mailto:${EMAIL_ADDRESS}`}
                            className="footer-quicklink-pill quicklink-email"
                            title="Direct Email Contact"
                        >
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="20" height="16" x="2" y="4" rx="2" />
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                            <span>Email</span>
                        </a>
                    </div>
                </div>

                {/* Interactive Copy Email Pill */}
                <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`footer-copy-email-pill ${copied ? 'copied' : ''}`}
                    title="Click to copy email address"
                >
                    <span className="copy-email-text">{EMAIL_ADDRESS}</span>
                    <span className="copy-email-badge">
                        {copied ? '✓ Copied!' : 'Copy'}
                    </span>
                </button>
            </div>

            {/* Bottom Bar: Copyright, Section Links & Social Links */}
            <div className="footer-bottom-bar">
                <span className="footer-copy">
                    &copy; {new Date().getFullYear()} Sudharsan K. All rights reserved.
                </span>
                <nav className="footer-links" aria-label="Footer sections">
                    <a href="#hero" className="footer-link">Home</a>
                    <a href="#about" className="footer-link">About</a>
                    <a href="#projects" className="footer-link">Projects</a>
                    <a href="#skills" className="footer-link">Skills</a>
                    <a href="#certificates" className="footer-link">Certificates</a>
                    <a href="#footer" className="footer-link footer-contact-link">Get in Touch</a>
                </nav>
            </div>
        </footer>
    );
}
