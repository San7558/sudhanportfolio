import React from 'react';
import { motion } from 'framer-motion';
import { HiCode, HiLightningBolt, HiAcademicCap, HiStar } from 'react-icons/hi';
import SectionHeader from '../components/SectionHeader';

const stats = [
    { icon: <HiLightningBolt />, value: '3 Month', label: 'Intern Experience', color: 'text-indigo-400' },
    { icon: <HiCode />, value: '05+', label: 'Projects Built', color: 'text-cyan-400' },
    { icon: <HiStar />, value: '04+', label: 'Satisfied Clients', color: 'text-violet-400' },
    { icon: <HiAcademicCap />, value: 'MCA', label: 'Graduate', color: 'text-emerald-400' },
];

const techList = [
    'React.js', 'Node.js', 'Python', 'PHP',
    'MySQL', 'MongoDB', 'Tailwind CSS', 'Bootstrap',
    'Git', 'REST APIs', 'JavaScript (ES6+)', 'HTML & CSS',
];

export default function About() {
    return (
        <section id="about" className="section-padding relative overflow-hidden">
            {/* BG glow */}
            <div className="absolute right-0 top-1/2 w-96 h-96 bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    tag="About Me"
                    title="Who"
                    highlight="I Am"
                    subtitle="A passionate developer committed to building impactful digital products."
                />

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left – Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="text-slate-300 leading-relaxed text-base mb-5">
                            I'm <strong className="text-white">Sudhan</strong>, a Full Stack Web Developer with a strong foundation in both frontend and backend development. I specialize in crafting responsive, high-performance web applications using modern JavaScript frameworks and Python.
                        </p>
                        <p className="text-slate-300 leading-relaxed text-base mb-5">
                            With hands-on experience across the full development lifecycle — from UI design to database architecture — I enjoy solving real-world problems through clean, maintainable code and thoughtful user experiences.
                        </p>
                        <p className="text-slate-400 leading-relaxed text-sm mb-8">
                            <span className="text-indigo-400 font-semibold">Career Goal:</span> To join a forward-thinking team where I can contribute to building scalable products, continuously grow my skills, and eventually lead impactful engineering projects.
                        </p>

                        {/* Technologies */}
                        <div>
                            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">Technologies I work with</h3>
                            <div className="flex flex-wrap gap-2">
                                {techList.map(tech => (
                                    <span
                                        key={tech}
                                        className="text-xs font-medium px-3 py-1.5 rounded-full glass border border-white/10 text-slate-300 hover:border-indigo-500/40 hover:text-indigo-300 transition-colors cursor-default"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right – Stats Grid */}
                    <div className="grid grid-cols-2 gap-5">
                        {stats.map(({ icon, value, label, color }, i) => (
                            <motion.div
                                key={label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="glass rounded-2xl p-6 card-hover border border-white/5"
                            >
                                <div className={`text-3xl mb-3 ${color}`}>{icon}</div>
                                <p className={`text-4xl font-black mb-1 ${color}`}>{value}</p>
                                <p className="text-slate-400 text-sm">{label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
