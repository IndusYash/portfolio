import React, { useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

/* ─── Project Data ─────────────────────────────────────────────────────────── */

interface Project {
    index: string;
    title: string;
    subtitle: string;
    description: string;
    techStack: string[];
    status: 'live' | 'in-progress' | 'completed';
    date: string;
    link?: string;
    highlights: string[];
    accentColor: string;
    accentGlow: string;
}

const projects: Project[] = [
    {
        index: '01',
        title: 'DocPilot AI',
        subtitle: 'Agentic Microsoft Word Copilot',
        description:
            'An agentic document copilot that creates, edits, reviews, and manages Word documents through natural language. Built on LangGraph, it autonomously plans, generates, validates page counts via PDF analysis, and self-repairs documents until requirements are met.',
        techStack: ['LangGraph', 'Python', 'OpenAI API', 'DOCX', 'PDF Analysis', 'Agentic AI'],
        status: 'in-progress',
        date: 'May 2026 — Present',
        link: '#',
        highlights: [
            'Natural language document generation & editing',
            'LangGraph agent framework with autonomous planning',
            'PDF-based page count validation & self-repair loop',
            'Evolving toward a full AI-powered Word Agent',
        ],
        accentColor: '#a855f7',
        accentGlow: 'rgba(168, 85, 247, 0.15)',
    },
    {
        index: '02',
        title: 'Internship Intelligence',
        subtitle: 'AI-Powered Automation Platform',
        description:
            'Automated internship aggregation platform with multi-source scraping using n8n and Playwright. Features ETL pipelines for scraping, normalization, deduplication, and AI-based ranking of internship opportunities with Telegram bot alerts.',
        techStack: ['n8n', 'Playwright', 'Node.js', 'Express.js', 'REST APIs', 'Telegram Bot'],
        status: 'in-progress',
        date: 'May 2026 — Present',
        link: '#',
        highlights: [
            'Multi-source web scraping & workflow orchestration',
            'ETL pipelines with AI-driven ranking',
            'Browser automation & API orchestration',
            'Telegram bot integration for real-time alerts',
        ],
        accentColor: '#22c55e',
        accentGlow: 'rgba(34, 197, 94, 0.15)',
    },
    {
        index: '03',
        title: 'InvestoBot',
        subtitle: 'AI-Powered Investment Chatbot',
        description:
            'A Streamlit-based financial assistant leveraging a locally fine-tuned LLaMA 2 model with RAG for real-time stock lookups and contextual financial insights.',
        techStack: ['Python', 'Streamlit', 'RAG', 'LLaMA 2', 'Financial APIs'],
        status: 'completed',
        date: 'Apr — May 2026',
        link: '#',
        highlights: [
            'Local fine-tuned LLM with RAG pipeline',
            'Real-time stock visualization & lookups',
            'Query-based financial advice engine',
        ],
        accentColor: '#3b82f6',
        accentGlow: 'rgba(59, 130, 246, 0.15)',
    },
    {
        index: '04',
        title: 'The Editorial Board',
        subtitle: 'Society Website',
        description:
            'Official society website for event hosting, registrations, and secure user authentication with dynamic event pages and reusable components.',
        techStack: ['React', 'Tailwind CSS', 'Node.js', 'Supabase'],
        status: 'completed',
        date: 'Dec 2025',
        link: '#',
        highlights: [
            'Responsive frontend with dynamic event pages',
            'Supabase auth & database integration',
            'Team collaboration with modular ownership',
        ],
        accentColor: '#06b6d4',
        accentGlow: 'rgba(6, 182, 212, 0.15)',
    },
];

/* ─── Status Badge ─────────────────────────────────────────────────────────── */

const StatusDot: React.FC<{ status: Project['status'] }> = ({ status }) => {
    const config = {
        'in-progress': { color: '#22c55e', label: 'In Progress', pulse: true },
        live: { color: '#22c55e', label: 'Live', pulse: true },
        completed: { color: '#64748b', label: 'Completed', pulse: false },
    };
    const { color, label, pulse } = config[status];
    return (
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider" style={{ color }}>
            <span className="relative flex h-2 w-2">
                {pulse && (
                    <span
                        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                        style={{ backgroundColor: color }}
                    />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: color }} />
            </span>
            {label}
        </span>
    );
};

/* ─── Arrow Button ─────────────────────────────────────────────────────────── */

const ArrowButton: React.FC<{
    direction: 'left' | 'right';
    onClick: () => void;
    disabled: boolean;
    accentColor: string;
}> = ({ direction, onClick, disabled, accentColor }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="absolute top-1/2 -translate-y-1/2 z-30 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 disabled:opacity-0 disabled:pointer-events-none hover:scale-110 active:scale-95"
        style={{
            [direction]: '-8px',
            background: disabled ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.06)',
            border: `1px solid ${disabled ? 'rgba(255,255,255,0.05)' : accentColor + '40'}`,
            boxShadow: disabled ? 'none' : `0 0 30px ${accentColor}20`,
        }}
        aria-label={direction === 'left' ? 'Previous project' : 'Next project'}
    >
        <svg
            className="w-6 h-6 md:w-7 md:h-7 transition-colors duration-200"
            fill="none"
            stroke={disabled ? 'rgba(255,255,255,0.15)' : accentColor}
            strokeWidth={2}
            viewBox="0 0 24 24"
        >
            {direction === 'left' ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            )}
        </svg>
    </button>
);

/* ─── Slide Content ────────────────────────────────────────────────────────── */

const slideVariants = {
    enter: (dir: number) => ({
        x: dir > 0 ? '40%' : '-40%',
        opacity: 0,
        scale: 0.95,
    }),
    center: {
        x: 0,
        opacity: 1,
        scale: 1,
    },
    exit: (dir: number) => ({
        x: dir < 0 ? '40%' : '-40%',
        opacity: 0,
        scale: 0.95,
    }),
};

const SlideContent: React.FC<{ project: Project; direction: number }> = ({ project, direction }) => (
    <motion.div
        key={project.index}
        custom={direction}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
            x: { type: 'tween', duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
            opacity: { duration: 0.35 },
            scale: { duration: 0.4 },
        }}
        className="absolute inset-0"
    >
        <div
            className="relative h-full rounded-2xl overflow-hidden flex flex-col"
            style={{
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${project.accentColor}30`,
                boxShadow: `0 0 80px ${project.accentGlow}, inset 0 1px 0 ${project.accentColor}20`,
            }}
        >
            {/* Top accent bar */}
            <div
                className="h-[3px] w-full shrink-0"
                style={{
                    background: `linear-gradient(90deg, ${project.accentColor}, ${project.accentColor}60, transparent)`,
                }}
            />

            {/* Background glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `radial-gradient(ellipse at 85% 5%, ${project.accentGlow}, transparent 55%)`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full p-8 md:p-10 lg:p-12">
                {/* Header */}
                <div className="flex items-start justify-between mb-8 gap-4">
                    <div className="flex items-center gap-4">
                        <span
                            className="font-display font-black text-5xl md:text-7xl leading-none select-none"
                            style={{
                                WebkitTextStroke: `2px ${project.accentColor}`,
                                color: 'transparent',
                                filter: `drop-shadow(0 0 12px ${project.accentColor}30)`,
                            }}
                        >
                            {project.index}
                        </span>
                        <div>
                            <h3 className="font-display font-bold text-2xl md:text-3xl text-white leading-tight">
                                {project.title}
                            </h3>
                            <p className="text-white/30 text-xs font-medium mt-1">{project.subtitle}</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                        <StatusDot status={project.status} />
                        <span className="text-white/15 text-[10px] font-medium tracking-widest uppercase">
                            {project.date}
                        </span>
                    </div>
                </div>

                {/* Two-column content */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Left */}
                    <div className="flex flex-col gap-5">
                        <p className="text-white/40 text-sm leading-relaxed">
                            {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.techStack.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 rounded-lg text-[10px] font-semibold tracking-wide"
                                    style={{
                                        background: `${project.accentColor}12`,
                                        border: `1px solid ${project.accentColor}30`,
                                        color: project.accentColor,
                                    }}
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right */}
                    <div className="flex flex-col gap-4">
                        <p className="text-white/20 text-[10px] font-semibold uppercase tracking-widest">
                            Key Highlights
                        </p>
                        <ul className="flex flex-col gap-3">
                            {project.highlights.map((h, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: 12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                                    className="flex items-start gap-3 text-white/35 text-sm leading-relaxed"
                                >
                                    <span
                                        className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full"
                                        style={{ backgroundColor: project.accentColor }}
                                    />
                                    {h}
                                </motion.li>
                            ))}
                        </ul>
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto inline-flex items-center gap-2 text-xs font-semibold transition-all duration-300 group/link w-fit"
                                style={{ color: project.accentColor }}
                            >
                                <span className="relative">
                                    View Project
                                    <span
                                        className="absolute bottom-0 left-0 h-px w-0 group-hover/link:w-full transition-all duration-300"
                                        style={{ backgroundColor: project.accentColor }}
                                    />
                                </span>
                                <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
);

/* ─── Projects Section ─────────────────────────────────────────────────────── */

const Projects: React.FC = () => {
    const headingRef = useRef(null);
    const headingInView = useInView(headingRef, { once: true, margin: '-60px' });

    const [[activeIndex, direction], setSlide] = useState([0, 0]);

    const goTo = useCallback((i: number) => {
        setSlide(([prev]) => [i, i > prev ? 1 : -1]);
    }, []);

    const goPrev = useCallback(() => {
        setSlide(([prev]) => [Math.max(prev - 1, 0), -1]);
    }, []);

    const goNext = useCallback(() => {
        setSlide(([prev]) => [Math.min(prev + 1, projects.length - 1), 1]);
    }, []);

    // Swipe support
    const dragStart = useRef(0);
    const onPointerDown = (e: React.PointerEvent) => { dragStart.current = e.clientX; };
    const onPointerUp = (e: React.PointerEvent) => {
        const diff = dragStart.current - e.clientX;
        if (Math.abs(diff) > 80) {
            if (diff > 0) goNext();
            else goPrev();
        }
    };

    const currentProject = projects[activeIndex];

    return (
        <section
            id="projects"
            className="relative bg-dark-900 overflow-hidden py-28"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
            <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-accent-purple/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[80px] pointer-events-none" />

            {/* Grid overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.02]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">

                {/* Header */}
                <div ref={headingRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={headingInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-blue/30 bg-accent-blue/10 mb-4">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
                            <span className="text-accent-blue text-xs font-semibold tracking-widest uppercase">
                                Selected Work
                            </span>
                        </div>
                        <h2 className="font-display font-black text-5xl md:text-6xl text-white mb-3 leading-tight">
                            Featured{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-blue">
                                Projects.
                            </span>
                        </h2>
                        <p className="text-white/35 text-sm leading-relaxed max-w-md">
                            A curated selection of things I've built — from agentic AI systems to full-stack platforms.
                        </p>
                    </motion.div>

                    {/* Dots + Counter */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={headingInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex items-center gap-4"
                    >
                        <div className="flex items-center gap-2.5">
                            {projects.map((p, i) => (
                                <button
                                    key={i}
                                    onClick={() => goTo(i)}
                                    aria-label={`Go to project ${i + 1}`}
                                    className="rounded-full transition-all duration-400"
                                    style={{
                                        width: activeIndex === i ? 36 : 10,
                                        height: 10,
                                        backgroundColor: activeIndex === i ? p.accentColor : 'rgba(255,255,255,0.1)',
                                        boxShadow: activeIndex === i ? `0 0 14px ${p.accentColor}60` : 'none',
                                    }}
                                />
                            ))}
                        </div>
                        <span className="text-white/15 text-xs font-mono ml-3">
                            <span className="text-white/50">{String(activeIndex + 1).padStart(2, '0')}</span>
                            {' / '}
                            {String(projects.length).padStart(2, '0')}
                        </span>
                    </motion.div>
                </div>

                {/* Carousel */}
                <div
                    className="relative"
                    style={{ minHeight: '460px' }}
                    onPointerDown={onPointerDown}
                    onPointerUp={onPointerUp}
                >
                    {/* Big Side Arrows */}
                    <ArrowButton
                        direction="left"
                        onClick={goPrev}
                        disabled={activeIndex === 0}
                        accentColor={currentProject.accentColor}
                    />
                    <ArrowButton
                        direction="right"
                        onClick={goNext}
                        disabled={activeIndex === projects.length - 1}
                        accentColor={currentProject.accentColor}
                    />

                    {/* Slide Area */}
                    <div className="mx-10 md:mx-20 relative" style={{ minHeight: '460px' }}>
                        <AnimatePresence initial={false} custom={direction} mode="popLayout">
                            <SlideContent
                                key={activeIndex}
                                project={currentProject}
                                direction={direction}
                            />
                        </AnimatePresence>
                    </div>
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-14 flex items-center justify-center"
                >
                    <a
                        href="https://github.com/IndusYash"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 px-6 py-3 rounded-full text-sm font-medium glow-border text-white/60 hover:text-white transition-all duration-300"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                        More on GitHub
                        <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </motion.div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
        </section>
    );
};

export default Projects;
