import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { HiMail, HiUser, HiChatAlt2, HiPaperAirplane } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';

// ─────────────────────────────────────────────────────────
// 🔑  EMAILJS CREDENTIALS  ← Change ONLY these 3 values
//     Get them from https://www.emailjs.com/account
// ─────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = 'service_7hmpbif';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_pl20j9g';  // e.g. 'template_xyz456'
const EMAILJS_PUBLIC_KEY = '7ceU0-bmSdCxMNZJb';   // e.g. 'A1B2C3D4E5F6G7H8'
// ─────────────────────────────────────────────────────────

const contactLinks = [
    { icon: <HiMail className="text-xl" />, label: 'Email', value: 'official.sansudhan@gmail.com', href: 'mailto:official.sansudhan@gmail.com', color: 'text-indigo-400' },
    { icon: <FaGithub className="text-xl" />, label: 'GitHub', value: 'github.com/San7558', href: 'https://github.com/San7558', color: 'text-slate-300' },
    { icon: <FaLinkedin className="text-xl" />, label: 'LinkedIn', value: 'linkedin.com/in/sudhan-r-7558127630san', href: 'https://linkedin.com/in/sudhan-r-7558127630san', color: 'text-blue-400' },
];

export default function Contact() {
    const formRef = useRef(null);
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        emailjs.sendForm(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            formRef.current,
            EMAILJS_PUBLIC_KEY
        ).then(() => {
            setStatus('sent');
            setForm({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 4000);
        }).catch(() => {
            setStatus('idle');
            alert('Something went wrong. Please try again or email me directly!');
        });
    };

    const inputClass = `w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500
    focus:outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 text-sm`;

    return (
        <section id="contact" className="section-padding relative overflow-hidden">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[500px] h-[300px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    tag="Get In Touch"
                    title="Let's"
                    highlight="Collaborate"
                    subtitle="Have a project in mind or just want to say hello? I'd love to hear from you!"
                />

                <div className="grid lg:grid-cols-5 gap-12 items-start">
                    {/* Left – Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2 flex flex-col gap-5"
                    >
                        <div className="glass rounded-2xl p-6 border border-white/5">
                            <h3 className="text-lg font-bold text-white mb-2">Let's build something great</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                I'm open to freelance projects, full-time roles, and collaboration opportunities. Reach out through the form or directly via the links below.
                            </p>
                        </div>

                        {contactLinks.map(({ icon, label, value, href, color }) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ x: 4 }}
                                className="glass rounded-xl p-4 border border-white/5 flex items-center gap-4 group hover:border-white/10 transition-all"
                            >
                                <div className={`w-10 h-10 rounded-full bg-white/5 flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
                                    {icon}
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase tracking-widest">{label}</p>
                                    <p className="text-sm text-slate-200 font-medium">{value}</p>
                                </div>
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Right – Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-3"
                    >
                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="glass rounded-2xl p-8 border border-white/5 flex flex-col gap-5"
                            id="contact-form"
                        >
                            {/* Name */}
                            <div className="relative">
                                <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-base" />
                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="Your Name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-11`}
                                />
                            </div>

                            {/* Email */}
                            <div className="relative">
                                <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-base" />
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="Your Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-11`}
                                />
                            </div>

                            {/* Message */}
                            <div className="relative">
                                <HiChatAlt2 className="absolute left-4 top-4 text-slate-500 text-base" />
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    required
                                    rows={5}
                                    placeholder="Your Message"
                                    value={form.message}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-11 resize-none`}
                                />
                            </div>

                            {/* Submit */}
                            <motion.button
                                id="contact-submit"
                                type="submit"
                                disabled={status === 'sending' || status === 'sent'}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${status === 'sent'
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-indigo-900/40'
                                    }`}
                            >
                                {status === 'sending' && (
                                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                    </svg>
                                )}
                                {status === 'sent' ? '✓ Message Sent!' : status === 'sending' ? 'Sending…' : (
                                    <>
                                        <HiPaperAirplane className="text-base rotate-90" />
                                        Send Message
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
