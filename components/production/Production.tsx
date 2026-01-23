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
        image: "prod.png",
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

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

                    {/* Content Side - Left */}
                    <div className="lg:col-span-5 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="space-y-2">
                                <h3 className="text-sm font-black text-blue-500 uppercase tracking-[0.5em]">{mainProject.subtitle}</h3>
                                <h4 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">{mainProject.title}</h4>
                            </div>

                            <p className="text-xl text-background/60 leading-relaxed font-light max-w-xl">
                                {mainProject.description}
                            </p>
                        </motion.div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                            {mainProject.features.map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex items-start gap-3 group/item"
                                >
                                    <div className="mt-1 p-1 rounded-md bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                        <CheckCircle2 className="w-3 h-3" />
                                    </div>
                                    <span className="text-sm font-semibold tracking-tight text-background/80 leading-snug">{feature}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Tech Stack */}
                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <p className="text-[0.6rem] font-black uppercase tracking-[0.3em] text-white/30">Technology Stack</p>
                            <div className="flex flex-wrap gap-2">
                                {mainProject.tech.map((tag) => (
                                    <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[0.65rem] font-bold uppercase tracking-wider text-white/50 hover:bg-white/10 hover:text-white transition-all cursor-default">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Primary Action Buttons */}
                        <div className="flex flex-wrap items-center gap-6 pt-4">
                            <motion.a
                                href={mainProject.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-8 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-blue-600 hover:text-white transition-all flex items-center gap-3"
                            >
                                Launch Application
                                <ExternalLink className="w-4 h-4" />
                            </motion.a>
                            <motion.a
                                href={mainProject.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ x: 5 }}
                                className="group flex items-center gap-3 text-xs font-black uppercase tracking-widest text-white/40 hover:text-white transition-all"
                            >
                                Repository
                                <Github className="w-5 h-5 transition-transform group-hover:rotate-12" />
                            </motion.a>
                        </div>
                    </div>

                    {/* Visual Side - Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="lg:col-span-7 relative"
                    >
                        {/* Browser-like Container */}
                        <div className="relative rounded-3xl overflow-hidden bg-[#1a1a1a] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.1)] group">
                            {/* Browser Header */}
                            <div className="h-10 bg-white/5 border-b border-white/10 flex items-center px-6 gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                                </div>
                                <div className="mx-auto w-1/2 h-5 rounded-md bg-white/5 flex items-center justify-center">
                                    <span className="text-[10px] text-white/20 font-medium tracking-tight">unify-pm.vercel.app</span>
                                </div>
                            </div>

                            {/* Image with dynamic hover overlay */}
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <img
                                    src={mainProject.image}
                                    alt={mainProject.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                                />
                                <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                                {/* Floating Badges Overlay */}
                                <div className="absolute top-6 right-6 flex flex-col gap-3">
                                    {[
                                        { icon: Zap, text: "Lightning Fast", color: "text-amber-400" },
                                        { icon: ShieldCheck, text: "Secure RBAC", color: "text-emerald-400" }
                                    ].map((badge, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.5 + (i * 0.1) }}
                                            className="px-4 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-3"
                                        >
                                            <badge.icon className={`w-3.5 h-3.5 ${badge.color}`} />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-white">{badge.text}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Background Decorative Cards */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full -z-10 animate-pulse"></div>
                        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full -z-10"></div>

                        {/* Floating Tech Indicators */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-8 right-12 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl z-20 hidden md:flex items-center gap-4"
                        >
                            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                                <Database className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-white/50 uppercase tracking-widest">Real-time Data</p>
                                <p className="text-sm font-bold text-white">PostgreSQL + Supabase</p>
                            </div>
                        </motion.div>
                    </motion.div>

                </div>
            </div>

            {/* Huge Background Text - Hidden on mobile to prevent horizontal overflow */}
            <div className="absolute -bottom-20 -right-20 text-[20rem] font-black text-white/[0.02] pointer-events-none select-none uppercase tracking-tighter hidden lg:block">
                UNIFY
            </div>
        </section>
    )
}

export default Production