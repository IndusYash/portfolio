import React, { useState } from 'react';

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 border-b border-white/5 py-4"
            style={{ backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="font-display font-bold text-xl tracking-tight">
                    <span className="text-gradient">YO</span>
                    <span className="text-white/40">.</span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-sm font-medium text-white/60 hover:text-white transition-colors duration-200 relative group"
                        >
                            {link}
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-accent-purple to-accent-blue group-hover:w-full transition-all duration-200" />
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <a
                    href="#contact"
                    className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium glow-border text-white/90 hover:text-white transition-colors duration-200"
                >
                    Hire Me
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </a>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white/70 hover:text-white p-1"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <div className="w-6 flex flex-col gap-1.5">
                        <span className={`h-px bg-current transition-transform duration-200 ${menuOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
                        <span className={`h-px bg-current transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
                        <span className={`h-px bg-current transition-transform duration-200 ${menuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
                    </div>
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden border-t border-white/5 px-6 py-4 flex flex-col gap-4 bg-dark-900/95">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-white/70 hover:text-white transition-colors py-1 text-sm"
                            onClick={() => setMenuOpen(false)}
                        >
                            {link}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
