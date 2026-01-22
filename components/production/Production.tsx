"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, CheckCircle2, Layout, Database, ShieldCheck, Zap } from 'lucide-react'

const Production = () => {
    const mainProject = {
        title: "Unify PM",
        subtitle: "Production-Grade Product Management System",
        description: "A comprehensive, high-performance product management system built for scale. Featuring a kanban board to manage task of projects, handle team members, and track project progress.",
        features: [
            "Project Management",
            "Team Management and Updates",
            "Advanced Kanban Board",
            "Chat rooms for collaborations",
            "Role-based Access Control (RBAC)",
            "Dashboard with Analytics",
        ],
        tech: ["Next.js 16", "TypeScript", "PostgreSQL", "Tailwind CSS", "Supabase", "Clerk Auth"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        link: "https://unify-pm.vercel.app/",
        github: "https://github.com/moon908/hr_erp"
    }

    return (
        <section id="production" className="py-24 md:py-40 bg-foreground text-background relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-white/[0.03] to-transparent"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/20 blur-[150px] rounded-full"></div>

            <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">

                {/* Header Section */}
                <div className="flex flex-col mb-16 md:mb-24 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 border border-background/20 text-xs font-bold uppercase tracking-widest text-background/60 w-fit"
                    >
                        <ShieldCheck className="w-3 h-3" />
                        Enterprise Ready
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-none"
                    >
                        Production <span className="text-white/20">Grade</span>.
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="lg:col-span-7 group relative"
                    >
                        <div className="relative rounded-[2rem] overflow-hidden shadow-[0_0_100px_rgba(255,255,255,0.05)] aspect-video md:aspect-[16/10]">
                            <img
                                src={mainProject.image}
                                alt={mainProject.title}
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-foreground/80 via-transparent to-transparent"></div>

                            {/* Floating Stats or Overlay */}
                            <div className="absolute bottom-10 left-10 right-10 flex flex-wrap gap-4 md:gap-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                <div className="flex items-center gap-2 text-background/80">
                                    <Zap className="w-4 h-4 text-yellow-400" />
                                    <span className="text-sm font-bold tracking-tight">Lightning Fast</span>
                                </div>
                                <div className="flex items-center gap-2 text-background/80">
                                    <Database className="w-4 h-4 text-blue-400" />
                                    <span className="text-sm font-bold tracking-tight">Scalable DB</span>
                                </div>
                                <div className="flex items-center gap-2 text-background/80">
                                    <Layout className="w-4 h-4 text-purple-400" />
                                    <span className="text-sm font-bold tracking-tight">Production Ready</span>
                                </div>
                            </div>
                        </div>

                        {/* Animated decorative frame */}
                        <div className="absolute inset-0 border border-white/5 rounded-[2rem] -translate-x-4 -translate-y-4 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700"></div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="lg:col-span-5 space-y-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            <h3 className="text-sm font-bold text-blue-400 uppercase tracking-[0.4em]">{mainProject.subtitle}</h3>
                            <h4 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter">{mainProject.title}</h4>
                            <p className="text-lg text-background/60 leading-relaxed font-light">
                                {mainProject.description}
                            </p>
                        </motion.div>

                        {/* Features List */}
                        <ul className="grid grid-cols-1 gap-4">
                            {mainProject.features.map((feature, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-4 group/item"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-blue-400 group-hover:scale-125 transition-transform" />
                                    <span className="text-sm font-medium tracking-tight text-background/80">{feature}</span>
                                </motion.li>
                            ))}
                        </ul>

                        {/* Tech Stack Horizontal Scroll */}
                        <div className="space-y-4 pt-4">
                            <p className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-background/40">Technology Stack</p>
                            <div className="flex flex-wrap gap-2">
                                {mainProject.tech.map((tag) => (
                                    <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[0.65rem] font-bold uppercase tracking-wider text-background/70 hover:bg-white/10 transition-colors">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Primary Action Buttons */}
                        <div className="flex items-center gap-8 pt-6">
                            <a
                                href={mainProject.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-10 py-5 bg-background text-foreground rounded-full font-bold text-sm uppercase tracking-widest shadow-2lx hover:scale-105 transition-all flex items-center gap-3 active:scale-95"
                            >
                                Live Demo
                                <ExternalLink className="w-4 h-4" />
                            </a>
                            <a
                                href={mainProject.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-background/60 hover:text-background transition-all"
                            >
                                Source Code
                                <Github className="w-5 h-5 transition-transform group-hover:rotate-12" />
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            {/* Huge Background Text */}
            <div className="absolute -bottom-20 -right-20 text-[20rem] font-black text-white/[0.02] pointer-events-none select-none uppercase tracking-tighter">
                UNIFY
            </div>
        </section>
    )
}

export default Production