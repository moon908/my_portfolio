"use client"
import { motion } from 'framer-motion'
import React from 'react'

const stack = [
    { id: 1, name: 'TYPESCRIPT' },
    { id: 2, name: 'REACT' },
    { id: 3, name: 'NEXT.JS' },
    { id: 4, name: 'TAILWIND CSS' },
    { id: 5, name: 'POSTGRESQL' },
    { id: 6, name: 'GSAP' },
    { id: 7, name: 'SUPABASE' },
    { id: 8, name: 'NODE.JS' },
]

const MarqueeRow = ({ items, direction = 'left', speed = 40 }: { items: typeof stack, direction?: 'left' | 'right', speed?: number }) => {
    return (
        <div className="relative flex overflow-hidden py-0 md:py-0 select-none">
            {/* Mask gradients for smooth edges */}
            <div className="absolute inset-y-0 left-0 w-20 md:w-40 z-10 bg-linear-to-r from-background to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-20 md:w-40 z-10 bg-linear-to-l from-background to-transparent pointer-events-none"></div>

            <motion.div
                className="flex whitespace-nowrap gap-8 md:gap-16 items-center"
                animate={{
                    x: direction === 'left' ? [0, "-50%"] : ["-50%", 0],
                }}
                transition={{
                    duration: speed,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                {/* Double the items to create seamless loop */}
                {[...items, ...items].map((item, index) => (
                    <div
                        key={`${item.id}-${index}`}
                        className="flex items-center gap-8 md:gap-16"
                    >
                        <h1 className={`text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter transition-all duration-500 hover:text-foreground cursor-default ${index % 2 === 0 ? 'text-foreground' : 'text-outline'
                            }`}>
                            {item.name}
                        </h1>
                        <span className="w-3 h-3 md:w-5 md:h-5 rounded-full border-2 border-foreground bg-transparent"></span>
                    </div>
                ))}
            </motion.div>
        </div>
    )
}

const Stack = () => {
    return (
        <section className="py-20 md:py-32 bg-background relative overflow-hidden">


            <div className="flex flex-col gap-0">
                <MarqueeRow items={stack} direction="left" speed={30} />
                <MarqueeRow items={stack} direction="right" speed={35} />
            </div>

            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[300px] bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
        </section>
    )
}

export default Stack