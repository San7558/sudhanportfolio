import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { HiArrowDownTray } from 'react-icons/hi2';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = navLinks.map(l => l.href.replace('#', ''));
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActive(sections[i]);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (href) => {
        setMenuOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-black/30' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <motion.a
                    href="#home"
                    onClick={e => { e.preventDefault(); handleNavClick('#home'); }}
                    whileHover={{ scale: 1.05 }}
                    className="text-xl font-bold font-['Space_Grotesk']"
                >
                    <span className="gradient-text">Sudhan</span>
                    <span className="text-slate-400">.R</span>
                </motion.a>

                {/* Desktop Links */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map(link => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
                                className={`text-sm font-medium transition-colors duration-200 relative group ${active === link.href.replace('#', '')
                                        ? 'text-indigo-400'
                                        : 'text-slate-400 hover:text-slate-100'
                                    }`}
                            >
                                {link.label}
                                <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300 ${active === link.href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full'
                                    }`} />
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Resume Button */}
                <a
                    href="/Sudhan Software Developer.pdf"
                    download
                    className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white transition-all duration-300 shadow-lg shadow-indigo-900/40 hover:shadow-indigo-700/40 hover:scale-105"
                >
                    <HiArrowDownTray className="text-base" />
                    Resume
                </a>

                {/* Mobile Hamburger */}
                <button
                    id="mobile-menu-toggle"
                    className="md:hidden text-slate-300 hover:text-white text-2xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <HiX /> : <HiMenu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden glass border-t border-white/5 overflow-hidden"
                    >
                        <ul className="flex flex-col px-6 py-4 gap-4">
                            {navLinks.map(link => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        onClick={e => { e.preventDefault(); handleNavClick(link.href); }}
                                        className="block text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a
                                    href="/Sudhan Software Developer.pdf"
                                    download
                                    className="flex items-center gap-2 w-fit px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
                                >
                                    <HiArrowDownTray />
                                    Resume
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
