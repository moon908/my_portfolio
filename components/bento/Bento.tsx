"use client"
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, Github } from 'lucide-react'

const Bento = () => {
    const images = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000",
            className: "md:col-span-2 md:row-span-2"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000",
            className: "md:col-span-2 md:row-span-1"
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000",
            className: "md:col-span-1 md:row-span-1"
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000",
            className: "md:col-span-1 md:row-span-1"
        },
        {
            id: 5,
            image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=1000",
            className: "md:col-span-4 md:row-span-1"
        }
    ];

    return (
        <section id="projects" className="py-24 md:py-40 bg-background overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">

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
                            className={`${item.className} group relative overflow-hidden rounded-[2rem] border border-border bg-secondary/30`}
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

                            {/* Hover Actions Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-end p-6 gap-3">
                                <motion.button
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-xl font-bold text-[10px] tracking-widest uppercase transition-colors hover:bg-blue-600 shadow-2xl backdrop-blur-md"
                                >
                                    <ExternalLink className="w-3 h-3" />
                                    View
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-background/40 border border-border text-foreground rounded-xl font-bold text-[10px] tracking-widest uppercase backdrop-blur-md transition-colors hover:bg-foreground hover:text-background shadow-2xl"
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
