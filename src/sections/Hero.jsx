import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMail, HiArrowDown } from 'react-icons/hi';

const rolesList = ['Web Developer', 'Software Developer', 'Full Stack Developer'];

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: 'easeOut' },
});

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);

    // Auto-loop role text every 2.2 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex(prev => (prev + 1) % rolesList.length);
        }, 2200);
        return () => clearInterval(interval);
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center px-6 overflow-hidden"
        >
            {/* Background glows */}
            <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Animated grid dots */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 pt-24 pb-12">

                {/* ─── Left: Text Content ─── */}
                <div className="flex-1 text-center lg:text-left">
                    {/* Badge */}
                    <motion.div {...fadeUp(0.1)}>
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-4 py-1.5 rounded-full mb-8">
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                            Available for work
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        {...fadeUp(0.2)}
                        className="text-5xl md:text-6xl xl:text-7xl font-black leading-tight text-white"
                    >
                        Hi, I'm{' '}
                        <span className="gradient-text">Sudhan</span>
                    </motion.h1>

                    {/* Animated Role Subtitle */}
                    <motion.div {...fadeUp(0.33)} className="mt-4 h-10 flex items-center justify-center lg:justify-start overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={roleIndex}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.45, ease: 'easeInOut' }}
                                className="text-xl md:text-2xl font-semibold gradient-text"
                            >
                                {rolesList[roleIndex]}
                            </motion.p>
                        </AnimatePresence>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        {...fadeUp(0.45)}
                        className="mt-5 text-slate-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0"
                    >
                        I craft high-performance, visually stunning web experiences. Passionate about turning complex problems into elegant, scalable solutions using modern technologies.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        {...fadeUp(0.55)}
                        className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
                    >
                        <a
                            href="#projects"
                            onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                            id="hero-view-projects"
                            className="px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-900/40 hover:shadow-indigo-700/50 hover:scale-105 transition-all duration-300"
                        >
                            View Projects
                        </a>
                        <a
                            href="#contact"
                            onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                            id="hero-contact-me"
                            className="px-8 py-3.5 rounded-full font-semibold text-slate-200 glass border border-white/10 hover:border-indigo-500/40 hover:text-white hover:scale-105 transition-all duration-300"
                        >
                            Contact Me
                        </a>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div {...fadeUp(0.65)} className="mt-8 flex items-center justify-center lg:justify-start gap-4">
                        {[
                            { icon: <FaGithub />, href: 'https://github.com/San7558', label: 'GitHub' },
                            { icon: <FaLinkedin />, href: 'https://linkedin.com/in/sudhan-r-7558127630san', label: 'LinkedIn' },
                            { icon: <HiMail />, href: 'mailto:official.sansudhan@gmail.com', label: 'Email' },
                        ].map(({ icon, href, label }) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                whileHover={{ scale: 1.15, y: -3 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-11 h-11 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-colors text-xl"
                            >
                                {icon}
                            </motion.a>
                        ))}
                    </motion.div>
                </div>

                {/* ─── Right: Profile Photo ─── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 40 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                    className="flex-shrink-0 flex items-center justify-center"
                >
                    {/* Outer glow ring */}
                    <div className="relative">
                        {/* Spinning gradient ring */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                            className="absolute -inset-2 rounded-full"
                            style={{
                                background: 'conic-gradient(from 0deg, #6366f1, #8b5cf6, #06b6d4, #6366f1)',
                                padding: '3px',
                                borderRadius: '9999px',
                            }}
                        />
                        {/* Static outer ring */}
                        <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-indigo-500/30 to-cyan-500/30 blur-sm" />

                        {/* Photo container */}
                        <div className="relative w-80 h-80 md:w-[420px] md:h-[420px] rounded-full overflow-hidden border-4 border-[#0a0f1e] shadow-2xl shadow-indigo-900/50">
                            <img
                                src="/profile.jpg"
                                alt="Sudhan – Full Stack Web Developer"
                                className="w-full h-full object-cover"
                                draggable={false}
                            />
                            {/* Subtle overlay gradient */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-transparent to-indigo-900/20" />
                        </div>

                        {/* Floating badge – Experience */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1, duration: 0.5, type: 'spring' }}
                            className="absolute -bottom-4 -left-4 glass border border-white/10 rounded-2xl px-4 py-2 shadow-xl"
                        >
                            <p className="text-xs text-slate-400">Experience</p>
                            <p className="text-lg font-black gradient-text">3 Months</p>
                        </motion.div>

                        {/* Floating badge – Projects */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
                            className="absolute -top-4 -right-4 glass border border-white/10 rounded-2xl px-4 py-2 shadow-xl"
                        >
                            <p className="text-xs text-slate-400">Projects Done</p>
                            <p className="text-lg font-black gradient-text">05+</p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
            >
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <HiArrowDown className="text-lg" />
                </motion.div>
            </motion.div>
        </section>
    );
}
