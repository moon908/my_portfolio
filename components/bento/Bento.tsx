"use client"
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, Github } from 'lucide-react'

const Bento = () => {
    const images = [
        {
            id: 1,
            image: "/juice.png",
            url: "https://fruitjuice-five.vercel.app/",
            github: "https://github.com/moon908/fruitjuice",
            className: "md:col-span-2 md:row-span-2"
        },
        {
            id: 2,
            image: "/hydra2.png",
            url: "https://hydra-vr-chi.vercel.app/",
            github: "https://github.com/moon908/hydra_vr",
            className: "md:col-span-2 md:row-span-1"
        },
        {
            id: 3,
            image: "/drink.png",
            url: "https://gsap-cocktails-pi-five.vercel.app/",
            github: "https://github.com/moon908/gsap_cocktails",
            className: "md:col-span-1 md:row-span-1"
        },
        {
            id: 4,
            image: "/clothes.png",
            url: "https://street-wear-two.vercel.app/",
            github: "https://github.com/moon908/street_wear",
            className: "md:col-span-1 md:row-span-1"
        },
        {
            id: 5,
            image: "/apple2.png",
            url: "https://apple-design-web-dev.vercel.app/",
            github: "https://github.com/moon908/apple-design-web-dev",
            className: "md:col-span-4 md:row-span-1"
        }
    ];

    return (
        <section id="projects" className="py-24 md:py-40 bg-background overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">

                {/* Header Section */}
                <div className="mb-16 md:mb-24 flex flex-col items-center text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                        viewport={{ once: true }}
                    >
                        <span className="px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-[10px] md:text-xs font-black tracking-[0.3em] uppercase text-blue-500 mb-8 inline-block backdrop-blur-sm">
                            Curated Collection
                        </span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-foreground mb-8 leading-[1.1]">
                            Best landing pages <br className="hidden md:block" /> by me
                        </h2>
                        <div className="flex items-center gap-4 justify-center">
                            <div className="h-px w-12 bg-border" />
                            <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                            <div className="h-px w-12 bg-border" />
                        </div>
                    </motion.div>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[300px]">
                    {images.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.7,
                                delay: idx * 0.1,
                                ease: [0.21, 0.47, 0.32, 0.98]
                            }}
                            className={`${item.className} group relative overflow-hidden rounded-4xl border border-border bg-secondary/30`}
                        >
                            <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
                                <Image
                                    src={item.image}
                                    alt={`Project ${item.id}`}
                                    fill
                                    className="object-cover filter brightness-[0.85] group-hover:brightness-100 transition-all duration-700"
                                    unoptimized
                                />
                            </div>

                            {/* Actions Overlay - Always visible on mobile, hover on desktop */}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 flex items-end justify-end p-4 md:p-6 gap-2 md:gap-3">
                                <motion.button
                                    onClick={() => window.open(item.url, "_blank")}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-xl font-bold text-[10px] tracking-widest uppercase transition-all hover:bg-blue-600 shadow-2xl backdrop-blur-md cursor-pointer"
                                >
                                    <ExternalLink className="w-3 h-3" />
                                    View
                                </motion.button>
                                <motion.button
                                    onClick={() => window.open(item.github, "_blank")}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-background/40 border border-border text-foreground rounded-xl font-bold text-[10px] tracking-widest uppercase backdrop-blur-md transition-all hover:bg-foreground hover:text-background shadow-2xl cursor-pointer"
                                >
                                    <Github className="w-3 h-3" />
                                    Source
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        </section>
    )
}

export default Bento
