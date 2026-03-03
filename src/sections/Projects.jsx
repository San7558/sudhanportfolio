import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';

const projects = [
    {
        title: 'AgroChain Platform',
        description: 'AI + Blockchain powered agro-product marketing system with price prediction, quality detection, and traceability features.',
        tech: ['React', 'Python', 'Flask', 'MySQL', 'Blockchain'],
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80',
        live: null,
        category: 'Full Stack',
    },
    {
        title: 'Tekwood Interiors E-Commerce ',
        description: 'A modern, fully responsive e-commerce platform with product listings, cart, checkout, and an admin dashboard.',
        tech: ['React', 'Tailwind CSS', 'JavaScript', 'REST API'],
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
        live: null,
        category: 'Frontend',
    },
    {
        title: 'Career Advisor Chatbot',
        description: 'AI-powered career advisory chatbot using NLP, content-based filtering, and cosine similarity for personalized recommendations.',
        tech: ['Python', 'Flask', 'NLP', 'JavaScript', 'MySQL'],
        image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80',
        live: null,
        category: 'AI/ML',
    },
    {
        title: 'Portfolio Website',
        description: 'This very portfolio — a fast, modern, SEO-optimized static site built with React, Vite, Tailwind, and Framer Motion.',
        tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80',
        live: null,
        category: 'Frontend',
    },
    {
        title: 'Panchayath Complaint Portal',
        description: 'AI-powered civic complaint system for local panchayath. Citizens can file roadside complaints using voice-to-text (AI). Includes a dedicated admin panel for panchayath officers to track and resolve complaints.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL'],
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80',
        live: null,
        category: 'Full Stack',
    },
    {
        title: 'VR Pumps – Company Website',
        description: 'Static company website for VR Pump, an industrial pump manufacturer. Features product listings, company info, service pages, and a contact form powered by PHP & MySQL.',
        tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
        image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80',
        live: 'https://vrpumps.com',
        category: 'Full Stack',
    },
];

const filters = ['All', 'Frontend', 'Full Stack', 'AI/ML'];

const tagColors = {
    React: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    Python: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20',
    Flask: 'bg-green-500/10 text-green-300 border-green-500/20',
    MySQL: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    JavaScript: 'bg-yellow-400/10 text-yellow-200 border-yellow-400/20',
    'REST API': 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    NLP: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
    'Node.js': 'bg-green-400/10 text-green-300 border-green-400/20',
    MongoDB: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    HTML: 'bg-orange-500/10 text-orange-300 border-orange-500/20',
    CSS: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
    PHP: 'bg-indigo-400/10 text-indigo-300 border-indigo-400/20',
    Blockchain: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
    Vite: 'bg-violet-400/10 text-violet-200 border-violet-400/20',
    'Tailwind CSS': 'bg-teal-500/10 text-teal-300 border-teal-500/20',
    'Framer Motion': 'bg-pink-400/10 text-pink-300 border-pink-400/20',
    'Socket.io': 'bg-gray-400/10 text-gray-300 border-gray-400/20',
};

function ProjectCard({ project, idx }) {
    return (
        <motion.article
            layout
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, delay: idx * 0.07 }}
            className="glass rounded-2xl overflow-hidden border border-white/5 card-hover group flex flex-col"
        >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent" />
                <span className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full bg-indigo-600/80 text-white backdrop-blur-sm">
                    {project.category}
                </span>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map(t => (
                        <span
                            key={t}
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${tagColors[t] || 'bg-slate-500/10 text-slate-300 border-slate-500/20'}`}
                        >
                            {t}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 mt-auto">
                    {project.live && (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} Live Demo`}
                            className="flex items-center gap-2 text-sm px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500 transition-all ml-auto"
                        >
                            <FaExternalLinkAlt className="text-xs" /> Live Demo
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
}

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filtered = activeFilter === 'All'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <section id="projects" className="section-padding relative overflow-hidden">
            <div className="absolute right-0 bottom-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    tag="My Work"
                    title="Featured"
                    highlight="Projects"
                    subtitle="A selection of projects that showcase my skills and creativity."
                />

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {filters.map(f => (
                        <button
                            key={f}
                            id={`filter-${f.toLowerCase().replace(/\//g, '-').replace(' ', '-')}`}
                            onClick={() => setActiveFilter(f)}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === f
                                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-900/30'
                                : 'glass border border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Cards Grid */}
                <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, idx) => (
                            <ProjectCard key={project.title} project={project} idx={idx} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
