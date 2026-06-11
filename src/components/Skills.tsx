import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Lanyard from './Lanyard';

const categories = [
    {
        label: 'Gen AI & Agentic AI',
        emoji: '🤖',
        color: '#c084fc',
        glow: 'rgba(192, 132, 252, 0.15)',
        border: 'rgba(192, 132, 252, 0.25)',
        skills: ['LangGraph', 'CrewAI', 'LangChain', 'LlamaIndex', 'OpenAI API', 'Gemini API', 'Ollama', 'Agentic Workflows', 'RAG'],
    },
    {
        label: 'Core & Frameworks',
        emoji: '⚡',
        color: '#60a5fa',
        glow: 'rgba(96, 165, 250, 0.15)',
        border: 'rgba(96, 165, 250, 0.25)',
        skills: ['Python', 'TypeScript', 'FastAPI', 'React.js', 'Node.js', 'Next.js', 'Tailwind CSS'],
    },
    {
        label: 'AI Data & Tools',
        emoji: '⚙',
        color: '#34d399',
        glow: 'rgba(52, 211, 153, 0.15)',
        border: 'rgba(52, 211, 153, 0.25)',
        skills: ['HuggingFace', 'Pinecone', 'ChromaDB', 'PGVector', 'Git', 'GitHub', 'VS Code'],
    },
];

const SkillBadge: React.FC<{ skill: string; color: string; delay: number; inView: boolean }> = ({
    skill,
    color,
    delay,
    inView,
}) => (
    <motion.span
        initial={{ opacity: 0, scale: 0.8, y: 6 }}
        animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 0.35, delay, ease: 'backOut' }}
        className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide"
        style={{
            background: `rgba(255,255,255,0.04)`,
            border: `1px solid ${color}40`,
            color: color,
            boxShadow: `0 0 12px ${color}10`,
        }}
    >
        {skill}
    </motion.span>
);

const SkillCard: React.FC<{ cat: typeof categories[0]; index: number }> = ({ cat, index }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-40px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
            className="relative rounded-2xl p-6 flex flex-col gap-4 overflow-hidden"
            style={{
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${cat.border}`,
                boxShadow: `0 0 40px ${cat.glow}`,
            }}
        >
            {/* Top accent bar */}
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                    background: `linear-gradient(90deg, transparent, ${cat.color}80, transparent)`,
                }}
            />

            {/* Header */}
            <div className="flex items-center gap-3">
                <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black shrink-0"
                    style={{
                        background: `${cat.color}15`,
                        border: `1px solid ${cat.color}30`,
                        color: cat.color,
                    }}
                >
                    {cat.emoji}
                </div>
                <div>
                    <p className="text-white font-bold text-sm leading-tight">{cat.label}</p>
                    <p className="text-white/25 text-xs mt-0.5">{cat.skills.length} technologies</p>
                </div>
                {/* Decorative dot cluster */}
                <div className="ml-auto flex gap-1 opacity-30">
                    {[...Array(3)].map((_, i) => (
                        <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: cat.color }}
                        />
                    ))}
                </div>
            </div>

            {/* Skill badges */}
            <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, si) => (
                    <SkillBadge
                        key={skill}
                        skill={skill}
                        color={cat.color}
                        delay={inView ? 0.15 + index * 0.1 + si * 0.05 : 0}
                        inView={inView}
                    />
                ))}
            </div>

            {/* Bottom glow blob */}
            <div
                className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full blur-2xl pointer-events-none"
                style={{ background: cat.glow }}
            />
        </motion.div>
    );
};

const Skills: React.FC = () => {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const headingInView = useInView(headingRef, { once: true, margin: '-60px' });

    return (
        <section
            ref={sectionRef}
            id="skills"
            className="relative min-h-screen bg-dark-900 flex items-center overflow-hidden"
        >
            {/* Background gradient blobs */}
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
            <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-accent-purple/8 rounded-full blur-[80px] pointer-events-none glow-blob animate-glow-pulse" />
            <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-accent-purple/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Subtle grid overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Two-column layout */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-24">

                {/* LEFT: Skills */}
                <div className="flex flex-col gap-8">
                    {/* Heading */}
                    <div ref={headingRef}>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={headingInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7 }}
                        >
                            {/* Label pill */}
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-purple/30 bg-accent-purple/10 mb-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-pulse" />
                                <span className="text-accent-purple text-xs font-semibold tracking-widest uppercase">Tech Stack</span>
                            </div>

                            <h2 className="font-display font-black text-5xl md:text-6xl text-white mb-3 leading-tight">
                                My{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-blue">
                                    Stack.
                                </span>
                            </h2>
                            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                                The libraries, frameworks, and architectures I leverage to build state-of-the-art AI agents and systems.
                            </p>
                        </motion.div>
                    </div>

                    {/* Skill cards */}
                    <div className="flex flex-col gap-4">
                        {categories.map((cat, i) => (
                            <SkillCard key={cat.label} cat={cat} index={i} />
                        ))}
                    </div>
                </div>

                {/* RIGHT: Lanyard */}
                <div className="relative h-screen w-full">
                    <Lanyard
                        position={[0, 0, 9]}
                        gravity={[0, -40, 0]}
                        className="w-full h-full"
                    />
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
        </section>
    );
};

export default Skills;
