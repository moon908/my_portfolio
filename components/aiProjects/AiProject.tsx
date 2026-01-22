"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Sparkles, Brain, Bot, Cpu } from 'lucide-react'

const projects = [
    {
        id: 1,
        title: "Fermi Medical AI",
        category: "Medical Expert with 6 AI Doctors",
        description: "An AI medical assistant is a smart healthcare tool that helps with basic medical support, symptom guidance, and routine tasks, making healthcare faster and more efficient",
        tech: ["NextJS", "ReactJS", "Typescript", "TailwindCSS", "Supabase", "Vapi"],
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop",
        link: "https://fermi-ai.vercel.app/",
        github: "https://github.com/moon908/Fermi_ai",
        icon: <Brain className="w-6 h-6" />
    },
    {
        id: 2,
        title: "Converso LMS",
        category: "AI Voice Learning Management System",
        description: "An AI LMS app is a smart learning platform that uses artificial intelligence to personalize education, track progress, and improve the learning experience for students and educators.",
        tech: ["LangChain", "LangGraph", "React", "Python", "TailwindCSS", "Typescript"],
        image: "https://images.unsplash.com/photo-1684188151594-3866bc040cbd?q=80&w=2000&auto=format&fit=crop",
        link: "https://ai-tutor-black-ten.vercel.app/",
        github: "https://github.com/moon908/AI-Tutor",
        icon: <Bot className="w-6 h-6" />
    }
]

const AiProject = () => {
    return (
        <section id="projects" className="py-24 md:py-40 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">

                {/* Section Header */}
                <div className="flex flex-col mb-16 md:mb-24">

                    <motion.h2
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-tight"
                    >
                        AI <span className="text-outline">Projects</span>.
                    </motion.h2>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.8 }}
                            className="group relative"
                        >
                            {/* Card Content */}
                            <div className="relative z-10 bg-secondary/30 border border-border rounded-[2.5rem] overflow-hidden backdrop-blur-sm flex flex-col h-full hover:border-foreground/20 transition-colors duration-500">

                                {/* Image Container */}
                                <div className="relative aspect-video overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover grayscale brightness-75 transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 group-hover:brightness-100"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent"></div>

                                    {/* Project Icon Badge */}
                                    <div className="absolute top-6 left-6 w-12 h-12 bg-background/80 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 shadow-xl">
                                        {project.icon}
                                    </div>
                                </div>

                                {/* Text content */}
                                <div className="p-8 md:p-12 flex flex-col grow space-y-6">
                                    <div className="space-y-2">
                                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
                                            {project.category}
                                        </p>
                                        <h3 className="text-3xl md:text-4xl font-bold tracking-tighter">{project.title}</h3>
                                    </div>

                                    <p className="text-muted-foreground leading-relaxed grow">
                                        {project.description}
                                    </p>

                                    {/* Tech stack tags */}
                                    <div className="flex flex-wrap gap-2 pt-4">
                                        {project.tech.map((tag) => (
                                            <span key={tag} className="px-3 py-1 rounded-full bg-foreground/5 border border-border text-[0.6rem] font-bold uppercase tracking-wider">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-6 pt-6">
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-blue-400 transition-colors group/link">
                                            View Project
                                            <ExternalLink className="w-4 h-4 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1" />
                                        </a>
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-purple-400 transition-colors group/git">
                                            View Source
                                            <Github className="w-4 h-4 transition-transform group-hover/git:rotate-12 group-hover/git:scale-110" />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative background blur per card */}
                            <div className={`absolute -bottom-10 -right-10 w-64 h-64 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[100px] rounded-full -z-10 ${index === 0 ? 'bg-blue-500/20' : 'bg-purple-500/20'}`}></div>
                        </motion.div>
                    ))}
                </div>

                {/* Background watermarks */}
                <div className="absolute top-1/2 right-[-5%] text-[12rem] font-bold text-foreground/2 pointer-events-none select-none uppercase tracking-tighter rotate-90 origin-center">
                    Artificial
                </div>
                <div className="absolute bottom-0 left-[5%] text-[12rem] font-bold text-foreground/2 pointer-events-none select-none uppercase tracking-tighter">
                    Intel
                </div>
            </div>

            {/* Global background effects */}
            <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-blue-500/2 blur-[150px] rounded-full -z-10 animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-purple-500/2 blur-[150px] rounded-full -z-10 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </section>
    )
}

export default AiProject
