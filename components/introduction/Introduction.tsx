"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, User, Database, Cpu, Globe } from 'lucide-react'

const Introduction = () => {

    return (
        <section id="about" className="relative py-24 md:py-40 overflow-hidden bg-background">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">

                {/* Top Section: Title and Badge */}
                <div className="flex flex-col items-center mb-16 lg:mb-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6"
                    >
                        <User className="w-3 h-3" />
                        Introduction
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-tight max-w-5xl"
                    >
                        Bridging <span className="text-outline">Code</span> & Creativity.
                    </motion.h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">

                    {/* Left Column: Content */}
                    <div className="w-full lg:w-7/12 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="space-y-6"
                        >
                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                                I'm <span className="underline decoration-2 underline-offset-8 decoration-foreground/20">Siddhesh Moon</span>, a builder with digital words.
                            </h3>
                            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
                                As a Full Stack Developer and AI Engineer, I don't just write code—I design experiences. My mission is to create software that feels as good as it functions, leveraging modern architecture and intelligent automation.
                            </p>
                        </motion.div>

                        {/* Feature Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {[
                                { icon: <Database className="w-5 h-5" />, title: "Full Stack Mastery", desc: "From pixel-perfect frontends to robust, scalable backend architectures." },
                                { icon: <Cpu className="w-5 h-5" />, title: "AI Integration", desc: "Implementing intelligent features that learn, adapt, and drive automation." },
                                { icon: <Globe className="w-5 h-5" />, title: "Good Animaations", desc: "Beautiful animation which are accessible to all screen sizes and smooth flow" },
                                { icon: <Sparkles className="w-5 h-5" />, title: "Clean Design", desc: "Prioritizing minimalist aesthetics without compromising on advanced functionality." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex gap-4 group"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-foreground/5 border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors duration-500">
                                        {item.icon}
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-bold uppercase tracking-wide text-sm">{item.title}</h4>
                                        <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-8 items-center pt-4">
                            <motion.button
                                whileHover={{ x: 5 }}
                                className="flex items-center gap-3 text-lg font-bold tracking-tighter group border-b-2 border-foreground pb-1"
                            >
                                Download My Resume
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </motion.button>
                        </div>
                    </div>

                    {/* Right Column: Image & Stats */}
                    <div className="w-full lg:w-5/12 space-y-16">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative group lg:mt-12"
                        >
                            <div className="relative z-10 rounded-[2.5rem] overflow-hidden aspect-[1/1] shadow-[0_0_100px_rgba(0,0,0,0.1)] grayscale hover:grayscale-0 transition-all duration-1000">
                                <img
                                    src="/enhance.png"
                                    alt="Siddhesh Moon - Developer"
                                    className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-1000"
                                />
                            </div>
                            {/* Decorative background gradient glow - fixed layering and increased visibility */}
                            <div className="absolute -inset-10 bg-linear-to-tr from-blue-500/30 via-purple-500/30 to-pink-500/30 blur-[100px] rounded-full z-0 animate-pulse-slow"></div>
                            <div className="absolute -inset-20 bg-linear-to-tr from-cyan-400/20 to-fuchsia-400/20 blur-[120px] rounded-full z-0 opacity-50"></div>


                        </motion.div>

                    </div>

                </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-indigo-500/[0.03] blur-[150px] rounded-full -z-10"></div>
            <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-rose-500/[0.03] blur-[150px] rounded-full -z-10"></div>
        </section>
    )
}

export default Introduction