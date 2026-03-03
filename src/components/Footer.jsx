import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMail, HiArrowUp } from 'react-icons/hi';

export default function Footer() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="bg-[#060b18] border-t border-white/5 py-10 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Brand */}
                <div className="text-center md:text-left">
                    <p className="font-bold text-lg font-['Space_Grotesk'] gradient-text">Sudhan</p>
                    <p className="text-slate-500 text-sm mt-1">Full Stack Web Developer</p>
                </div>

                {/* Social Icons */}
                <div className="flex items-center gap-5">
                    {[
                        { icon: <FaGithub />, href: 'https://github.com/San7558', label: 'GitHub' },
                        { icon: <FaLinkedin />, href: 'https://linkedin.com/in/sudhan-r-7558127630san', label: 'LinkedIn' },
                        { icon: <HiMail />, href: 'mailto:official.sansudhan@email.com', label: 'Email' },
                    ].map(({ icon, href, label }) => (
                        <motion.a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            whileHover={{ scale: 1.2, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/40 border border-white/10 transition-colors text-lg"
                        >
                            {icon}
                        </motion.a>
                    ))}
                </div>

                {/* Copyright + Back To Top */}
                <div className="flex flex-col items-center md:items-end gap-3">
                    <motion.button
                        onClick={scrollToTop}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        id="back-to-top"
                        aria-label="Back to top"
                        className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-900/40"
                    >
                        <HiArrowUp className="text-lg" />
                    </motion.button>
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} Sudhan. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
