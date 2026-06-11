import React, { useState } from 'react';
import { motion } from 'framer-motion';

/* Speed lines rendered as SVG — pure CSS, zero JS cost */
const SpeedLines: React.FC = () => (
    <svg
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
        aria-hidden="true"
    >
        {/* Radiating speed lines from right-center (where the knight is) */}
        {Array.from({ length: 28 }).map((_, i) => {
            const angle = (i / 28) * 360;
            const rad = (angle * Math.PI) / 180;
            const cx = 1050; // origin x — right side
            const cy = 450;  // origin y — center
            const len = 1800;
            const x2 = cx + Math.cos(rad) * len;
            const y2 = cy + Math.sin(rad) * len;
            const opacity = 0.03 + (i % 3) * 0.015;
            const strokeW = i % 4 === 0 ? 2 : 0.8;
            return (
                <line
                    key={i}
                    x1={cx}
                    y1={cy}
                    x2={x2}
                    y2={y2}
                    stroke="white"
                    strokeWidth={strokeW}
                    opacity={opacity}
                />
            );
        })}
    </svg>
);

const Hero: React.FC = () => {
    const [hovered, setHovered] = useState(false);
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-dark-900">

            {/* Background gradient blobs */}
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
            <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-accent-purple/8 rounded-full blur-[80px] pointer-events-none glow-blob animate-glow-pulse" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[80px] pointer-events-none" />

            {/* Speed lines */}
            <SpeedLines />

            {/* JAI BHAVANI — vertical watermark */}
            <div
                className="absolute bottom-16 right-6 pointer-events-none select-none"
                style={{ transform: 'rotate(90deg)', transformOrigin: 'bottom right' }}
            >
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="font-display font-black whitespace-nowrap"
                    style={{
                        fontSize: 'clamp(2.5rem, 5vw, 5rem)',
                        letterSpacing: '0.15em',
                        WebkitTextStroke: '1.5px rgba(168,85,247,0.4)',
                        color: 'transparent',
                    }}
                >
                    JAI BHAVANI
                </motion.span>
            </div>

            {/* Diagonal accent slash lines */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {['-translate-x-20', 'translate-x-8', 'translate-x-36'].map((t, i) => (
                    <div
                        key={i}
                        className={`absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent-purple/10 to-transparent ${t}`}
                        style={{ left: `${30 + i * 5}%`, transform: `${t} rotate(12deg) scaleY(1.5)` }}
                    />
                ))}
            </div>

            {/* Main content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 min-h-screen pt-24 pb-16">

                    {/* Left — Text */}
                    <div className="flex-1 max-w-2xl">

                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                        >
                            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-accent-glow/60 mb-5">
                                — Yashvardhan Ojha
                            </p>
                            <h1 className="font-display font-black leading-[0.95] mb-4">
                                <span className="block text-[clamp(3rem,7vw,6rem)] text-white">
                                    Yashvardhan
                                </span>
                                <span
                                    className="block text-[clamp(3rem,7vw,6rem)]"
                                    style={{
                                        background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 60%, #06b6d4 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    Ojha.
                                </span>
                            </h1>
                        </motion.div>

                        {/* Animated divider */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
                            className="w-16 h-px bg-gradient-to-r from-accent-purple to-transparent mb-6 origin-left"
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.9 }}
                        >
                            <p className="text-sm md:text-base font-medium text-white/40 mb-3 uppercase tracking-widest">
                                AI Developer · Agentic Systems Architect
                            </p>
                            <p className="text-sm md:text-base text-white/25 leading-relaxed max-w-sm">
                                Designing and building next-gen autonomous agents, RAG pipelines, and intelligent AI-powered experiences.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 1.1 }}
                            className="flex flex-wrap gap-4 mt-10"
                        >
                            <a
                                href="#projects"
                                className="px-6 py-2.5 rounded-full font-semibold text-sm text-white transition-all duration-200 hover:opacity-90 hover:scale-105"
                                style={{ background: 'linear-gradient(135deg, #7c3aed, #3b82f6)' }}
                            >
                                Projects ↗
                            </a>
                            <a
                                href="#contact"
                                className="px-6 py-2.5 rounded-full font-semibold text-sm glass glow-border text-white/70 hover:text-white transition-all duration-200 hover:scale-105"
                            >
                                Let's talk
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.7, delay: 1.3 }}
                            className="flex items-center gap-4 mt-8"
                        >
                            {[
                                {
                                    name: 'GitHub', href: 'https://github.com/IndusYash',
                                    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>,
                                },
                                {
                                    name: 'LinkedIn', href: 'https://www.linkedin.com/in/yashvardhann/',
                                    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
                                },
                                {
                                    name: 'Twitter', href: 'https://twitter.com',
                                    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
                                },
                            ].map((s) => (
                                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                                    className="text-white/25 hover:text-accent-glow transition-colors duration-200" aria-label={s.name}>
                                    {s.icon}
                                </a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right — Spline 3D */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                        className="flex-1 w-full lg:max-w-[850px] h-[520px] lg:h-[800px] relative"
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                    >
                        <div className="absolute inset-0 rounded-3xl bg-gradient-radial from-accent-purple/15 via-transparent to-transparent blur-3xl scale-110 pointer-events-none" />

                        {/* JAI — behind the head */}
                        <div
                            className="absolute left-0 right-0 pointer-events-none select-none flex justify-center"
                            style={{ top: '5%', zIndex: 0 }}
                        >
                            <span
                                className="font-display font-black whitespace-nowrap"
                                style={{
                                    fontSize: 'clamp(2.5rem, 5.5vw, 6rem)',
                                    letterSpacing: '0.28em',
                                    WebkitTextStroke: '2px rgba(168,85,247,0.8)',
                                    color: 'transparent',
                                    transform: 'rotate(-10deg)',
                                    opacity: hovered ? 1 : 0,
                                    transition: 'opacity 0.4s ease',
                                    textShadow: hovered ? '0 0 40px rgba(168,85,247,0.5)' : 'none',
                                }}
                            >
                                JAI
                            </span>
                        </div>

                        {/* BHAVANI — behind the body */}
                        <div
                            className="absolute left-0 right-0 pointer-events-none select-none flex justify-center"
                            style={{ top: '18%', zIndex: 0 }}
                        >
                            <span
                                className="font-display font-black whitespace-nowrap"
                                style={{
                                    fontSize: 'clamp(2rem, 4.5vw, 5rem)',
                                    letterSpacing: '0.06em',
                                    WebkitTextStroke: '2px rgba(168,85,247,0.8)',
                                    color: 'transparent',
                                    transform: 'rotate(-10deg)',
                                    opacity: hovered ? 1 : 0,
                                    transition: 'opacity 0.4s ease 0.08s',
                                    textShadow: hovered ? '0 0 40px rgba(168,85,247,0.5)' : 'none',
                                }}
                            >
                                BHAVANI
                            </span>
                        </div>

                        <iframe
                            src="https://my.spline.design/chibiknightanimation-opMZjkwgVq46W2cgaTc4Wl6F/"
                            frameBorder={0}
                            width="100%"
                            height="100%"
                            title="Chibi Knight 3D Animation"
                            className="rounded-2xl relative"
                            style={{ background: 'transparent', zIndex: 1, position: 'relative' }}
                        />
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-white/20 uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"
                />
            </motion.div>
        </section>
    );
};

export default Hero;
