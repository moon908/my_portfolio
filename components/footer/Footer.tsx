"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Instagram, Mail, ArrowUpRight, Heart, Cpu, Phone } from 'lucide-react'
import Link from 'next/link'

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: <Github className="w-5 h-5" />, href: "https://github.com/moon908", label: "Github" },
        { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/siddhesh-moon-0b17b6201/", label: "LinkedIn" },
        { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" }
    ];

    const footerLinks = [
        {
            title: "Navigation",
            links: [
                { name: "Home", href: "#hero" },
                { name: "Projects", href: "#projects" },
                { name: "Services", href: "#services" },
                { name: "Contact", href: "#connect" }
            ]
        },
        {
            title: "Services",
            links: [
                { name: "Web Development", href: "#" },
                { name: "UI/UX Design", href: "#" },
                { name: "Full Stack Apps", href: "#" },
                { name: "Consulting", href: "#" }
            ]
        }
    ];

    return (
        <footer className="relative bg-background pt-24 pb-12 overflow-hidden border-t border-border/50">
            {/* Background Gradient Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">

                    {/* Brand Section */}
                    <div className="lg:col-span-5 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-secondary/50 border border-border backdrop-blur-sm"
                        >
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Available for new opportunities</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
                                SIDDHESH<span className="text-blue-500">.</span>
                            </h2>
                            <p className="text-lg text-muted-foreground max-w-sm leading-relaxed font-light">
                                Crafting digital experiences that bridge the gap between imagination and reality. Let&apos;s build the future together.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center gap-4"
                        >
                            {socialLinks.map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    className="w-12 h-12 rounded-2xl bg-secondary/50 border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-500 shadow-sm"
                                    title={social.label}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Links Section */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
                        {footerLinks.map((section, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + (idx * 0.1) }}
                                className="space-y-6"
                            >
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                                    {section.title}
                                </h3>
                                <ul className="space-y-4">
                                    {section.links.map((link, i) => (
                                        <li key={i}>
                                            <a
                                                href={link.href}
                                                className="text-muted-foreground hover:text-foreground hover:translate-x-2 transition-all duration-300 flex items-center gap-2 group text-sm"
                                            >
                                                <span className="w-0 h-[1px] bg-blue-500 group-hover:w-4 transition-all duration-300"></span>
                                                {link.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}

                        {/* Contact Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="col-span-2 md:col-span-1 space-y-6"
                        >
                            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                                Getting in touch
                            </h3>
                            <div className="space-y-4">
                                <a
                                    href="mailto:siddheshmoon908@gmail.com"
                                    className="group block space-y-1"
                                >
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-blue-500 transition-colors">Shoot me a mail</p>
                                    <p className="text-sm font-medium flex items-center gap-2">
                                        siddheshmoon908@gmail.com
                                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-1 translate-x-1 transition-all" />
                                    </p>
                                </a>
                                <a
                                    href="tel:+919322306822"
                                    className="group block space-y-1 pt-2"
                                >
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-blue-500 transition-colors">Call me</p>
                                    <p className="text-sm font-medium flex items-center gap-2">
                                        +91 8010347901
                                        <Phone className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-y-1 translate-x-1 transition-all" />
                                    </p>
                                </a>
                                <div className="pt-4">
                                    <Link
                                        href="#connect"
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-xl bg-foreground text-background hover:bg-blue-600 transition-colors"
                                    >
                                        Start a Project
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-sm text-muted-foreground flex items-center gap-2 font-medium"
                    >
                        © {currentYear} Siddhesh Moon. All rights reserved.
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-muted-foreground"
                    >

                        <div className="flex items-center gap-2">
                            <Cpu className="w-3 h-3" />
                            Open to <span className="text-foreground">Oportunities</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll to Top Hidden button - functionality can be added if requested */}
            <div className="absolute bottom-12 right-12 hidden md:block">
                <div className="w-1 h-16 bg-gradient-to-t from-blue-500/20 to-transparent rounded-full mx-auto"></div>
            </div>
        </footer>
    )
}

export default Footer