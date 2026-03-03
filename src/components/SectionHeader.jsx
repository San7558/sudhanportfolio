import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ tag, title, highlight, subtitle }) {
    return (
        <div className="text-center mb-16">
            <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-4 py-1.5 rounded-full mb-4"
            >
                {tag}
            </motion.span>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-white leading-tight"
            >
                {title}{' '}
                {highlight && <span className="gradient-text">{highlight}</span>}
            </motion.h2>
            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-slate-400 mt-4 max-w-xl mx-auto text-base leading-relaxed"
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );
}
