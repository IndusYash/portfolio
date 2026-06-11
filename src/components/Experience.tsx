import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ─── Data ─────────────────────────────────────────────────────────────────── */

interface ExperienceItem {
    role: string;
    company: string;
    type: string;
    period: string;
    current: boolean;
    description: string[];
    techUsed: string[];
    accentColor: string;
}

const experiences: ExperienceItem[] = [
    {
        role: 'AI Developer Intern',
        company: 'ATG World Networks',
        type: 'Internship',
        period: 'May 2026 — Present',
        current: true,
        description: [
            'Developing and exploring agentic AI workflows using LangChain and LangGraph',
            'Working with Large Language Models (LLMs), prompt engineering, and multi-agent orchestration systems',
            'Contributing to the design and optimization of AI-driven solutions for enterprise applications',
        ],
        techUsed: ['LangChain', 'LangGraph', 'LLMs', 'Prompt Engineering', 'Multi-Agent Systems'],
        accentColor: '#a855f7',
    },
];

interface PositionItem {
    role: string;
    org: string;
    period: string;
}

const positions: PositionItem[] = [
    { role: 'Secretary', org: 'The Editorial Board (University\'s official publishing body)', period: '2026 — 2027' },
    { role: 'Executive Member', org: 'FLUX', period: '2025 — 2027' },
    { role: 'Executive Member', org: 'Abhyudaya — Annual Art-Cultural & Literary Fest, MMMUT', period: '2024 — 2027' },
];

interface AchievementItem {
    text: string;
}

const achievements: AchievementItem[] = [
    { text: 'Selected for Smart India Hackathon (SIH) Internals at MMMUT — demonstrated problem-solving in a competitive tech environment' },
    { text: 'Founding member of FLUX, Department of Computer Science and Engineering at MMMUT' },
];

/* ─── Experience Section ───────────────────────────────────────────────────── */

const Experience: React.FC = () => {
    const headingRef = useRef(null);
    const headingInView = useInView(headingRef, { once: true, margin: '-60px' });

    return (
        <section id="experience" className="relative bg-dark-900 overflow-hidden py-28">
            {/* Background */}
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
            <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-accent-purple/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Grid overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.02]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
                {/* Heading */}
                <div ref={headingRef} className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={headingInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-purple/30 bg-accent-purple/10 mb-4">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-pulse" />
                            <span className="text-accent-purple text-xs font-semibold tracking-widest uppercase">
                                Experience & Leadership
                            </span>
                        </div>
                        <h2 className="font-display font-black text-5xl md:text-6xl text-white mb-3 leading-tight">
                            Where I've{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-blue">
                                Worked.
                            </span>
                        </h2>
                        <p className="text-white/60 text-sm leading-relaxed max-w-md">
                            Professional experience, positions of responsibility, and milestones.
                        </p>
                    </motion.div>
                </div>

                {/* Experience Card */}
                {experiences.map((exp, i) => {
                    const cardRef = useRef(null);
                    const cardInView = useInView(cardRef, { once: true, margin: '-40px' });
                    return (
                        <motion.div
                            ref={cardRef}
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={cardInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="relative rounded-2xl overflow-hidden mb-10"
                            style={{
                                background: 'rgba(255,255,255,0.02)',
                                border: `1px solid ${exp.accentColor}30`,
                                boxShadow: `0 0 60px ${exp.accentColor}08`,
                            }}
                        >
                            {/* Top accent bar */}
                            <div className="h-[3px]" style={{ background: `linear-gradient(90deg, ${exp.accentColor}, ${exp.accentColor}40, transparent)` }} />

                            <div className="p-8 md:p-10">
                                {/* Header */}
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                                    <div>
                                        <h3 className="font-display font-bold text-2xl text-white mb-1">{exp.role}</h3>
                                        <p className="text-white/75 text-sm font-medium">{exp.company}</p>
                                    </div>
                                    <div className="flex items-center gap-3 shrink-0">
                                        {exp.current && (
                                            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-green-400">
                                                <span className="relative flex h-2 w-2">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                                                </span>
                                                Current
                                            </span>
                                        )}
                                        <span className="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border" style={{ color: exp.accentColor, borderColor: `${exp.accentColor}30`, background: `${exp.accentColor}10` }}>
                                            {exp.type}
                                        </span>
                                        <span className="text-white/55 text-xs font-medium">{exp.period}</span>
                                    </div>
                                </div>

                                {/* Bullet points */}
                                <ul className="flex flex-col gap-3 mb-6">
                                    {exp.description.map((d, j) => (
                                        <motion.li
                                            key={j}
                                            initial={{ opacity: 0, x: -12 }}
                                            animate={cardInView ? { opacity: 1, x: 0 } : {}}
                                            transition={{ duration: 0.4, delay: 0.2 + j * 0.08 }}
                                            className="flex items-start gap-3 text-white/75 text-sm leading-relaxed"
                                        >
                                            <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: exp.accentColor }} />
                                            {d}
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* Tech used */}
                                <div className="flex flex-wrap gap-2">
                                    {exp.techUsed.map((t) => (
                                        <span key={t} className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold tracking-wide" style={{ background: `${exp.accentColor}10`, border: `1px solid ${exp.accentColor}25`, color: exp.accentColor }}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}

                {/* Two column: Positions + Achievements */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                    {/* Positions of Responsibility */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.6 }}
                        className="rounded-2xl p-7"
                        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                        <h3 className="font-display font-bold text-lg text-white mb-5 flex items-center gap-2">
                            <span className="text-accent-blue">⚡</span> Positions of Responsibility
                        </h3>
                        <div className="flex flex-col gap-4">
                            {positions.map((p, i) => (
                                <div key={i} className="flex items-start gap-3 group">
                                    <div className="mt-1 shrink-0 w-2 h-2 rounded-full bg-accent-blue/40 group-hover:bg-accent-blue transition-colors duration-200" />
                                    <div>
                                        <p className="text-white/80 text-sm font-medium">{p.role}</p>
                                        <p className="text-white/60 text-xs mt-0.5">{p.org}</p>
                                        <p className="text-white/50 text-[10px] font-medium tracking-wider uppercase mt-1">{p.period}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Achievements */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="rounded-2xl p-7"
                        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                        <h3 className="font-display font-bold text-lg text-white mb-5 flex items-center gap-2">
                            <span className="text-accent-glow">🏆</span> Achievements
                        </h3>
                        <div className="flex flex-col gap-4">
                            {achievements.map((a, i) => (
                                <div key={i} className="flex items-start gap-3 group">
                                    <div className="mt-1 shrink-0 w-2 h-2 rounded-full bg-accent-glow/40 group-hover:bg-accent-glow transition-colors duration-200" />
                                    <p className="text-white/75 text-sm leading-relaxed">{a.text}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
        </section>
    );
};

export default Experience;
