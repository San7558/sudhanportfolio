import React from 'react';
import { motion } from 'framer-motion';
import {
    FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap,
    FaPython, FaPhp, FaGitAlt, FaGithub, FaDatabase,
} from 'react-icons/fa';
import { SiTailwindcss, SiMysql } from 'react-icons/si';
import SectionHeader from '../components/SectionHeader';

const categories = [
    {
        title: 'Frontend',
        color: 'from-indigo-600/20 to-violet-600/20',
        border: 'border-indigo-500/20',
        accent: 'text-indigo-400',
        skills: [
            { name: 'HTML5', icon: <FaHtml5 className="text-orange-400" />, level: 95 },
            { name: 'CSS3', icon: <FaCss3Alt className="text-blue-400" />, level: 90 },
            { name: 'JavaScript', icon: <FaJs className="text-yellow-400" />, level: 85 },
            { name: 'React.js', icon: <FaReact className="text-cyan-400" />, level: 85 },
            { name: 'Bootstrap', icon: <FaBootstrap className="text-violet-400" />, level: 80 },
            { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-300" />, level: 82 },
        ],
    },
    {
        title: 'Backend',
        color: 'from-violet-600/20 to-pink-600/20',
        border: 'border-violet-500/20',
        accent: 'text-violet-400',
        skills: [
            { name: 'Python', icon: <FaPython className="text-yellow-300" />, level: 80 },
            { name: 'PHP', icon: <FaPhp className="text-indigo-400" />, level: 70 },
        ],
    },
    {
        title: 'Database',
        color: 'from-cyan-600/20 to-teal-600/20',
        border: 'border-cyan-500/20',
        accent: 'text-cyan-400',
        skills: [
            { name: 'MySQL', icon: <SiMysql className="text-blue-400" />, level: 80 },
        ],
    },
    {
        title: 'Tools',
        color: 'from-emerald-600/20 to-teal-600/20',
        border: 'border-emerald-500/20',
        accent: 'text-emerald-400',
        skills: [
            { name: 'Git', icon: <FaGitAlt className="text-orange-500" />, level: 85 },
            { name: 'GitHub', icon: <FaGithub className="text-slate-300" />, level: 85 },
        ],
    },
];

function SkillCard({ name, icon, level, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ scale: 1.03 }}
            className="glass rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all"
        >
            <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{icon}</span>
                <span className="text-sm font-medium text-slate-200">{name}</span>
                <span className="ml-auto text-xs text-slate-500">{level}%</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: delay + 0.2, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                />
            </div>
        </motion.div>
    );
}

export default function Skills() {
    return (
        <section id="skills" className="section-padding relative overflow-hidden">
            <div className="absolute left-0 top-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    tag="My Skills"
                    title="What I"
                    highlight="Work With"
                    subtitle="A curated set of technologies I use to build modern, scalable applications."
                />

                <div className="grid md:grid-cols-2 gap-8">
                    {categories.map((cat, ci) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: ci * 0.1 }}
                            className={`rounded-2xl p-6 bg-gradient-to-br ${cat.color} border ${cat.border}`}
                        >
                            <h3 className={`text-sm font-bold uppercase tracking-widest mb-5 ${cat.accent}`}>
                                {cat.title}
                            </h3>
                            <div className="flex flex-col gap-3">
                                {cat.skills.map((skill, si) => (
                                    <SkillCard
                                        key={skill.name}
                                        {...skill}
                                        delay={ci * 0.1 + si * 0.08}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
