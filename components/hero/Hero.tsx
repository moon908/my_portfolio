"use client"
import React, { useState, useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'

const Hero = () => {
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        // Trigger animations after component mounts
        const timer = setTimeout(() => {
            setIsLoaded(true)
        }, 100)
        return () => clearTimeout(timer)
    }, [])

    const techIcons = [
        { name: 'JavaScript', icon: '⚡', position: 'top-[15%] left-[8%]', delay: '0s', color: 'bg-yellow-400/10 border-yellow-400/30' },
        { name: 'React', icon: '⚛️', position: 'top-[25%] right-[12%]', delay: '0.5s', color: 'bg-cyan-400/10 border-cyan-400/30' },
        { name: 'Tailwind', icon: '🎨', position: 'top-[45%] left-[5%]', delay: '1s', color: 'bg-sky-400/10 border-sky-400/30' },
        { name: 'GSAP', icon: '🎬', position: 'top-[60%] right-[8%]', delay: '1.5s', color: 'bg-green-400/10 border-green-400/30' },
        { name: 'PostgreSQL', icon: '🐘', position: 'bottom-[20%] left-[10%]', delay: '2s', color: 'bg-blue-400/10 border-blue-400/30' },
        { name: 'Next.js', icon: '▲', position: 'bottom-[15%] right-[15%]', delay: '2.5s', color: 'bg-gray-400/10 border-gray-400/30' },
        { name: 'Supabase', icon: '🔥', position: 'top-[35%] right-[5%]', delay: '3s', color: 'bg-emerald-400/10 border-emerald-400/30' },
    ]

    return (
        <section className="relative flex flex-col items-center justify-center min-h-[85vh] px-4 text-center md:px-10 lg:px-20 py-20 overflow-hidden">

            {/* Floating Tech Icons */}
            {techIcons.map((tech, index) => (
                <div
                    key={index}
                    className={`absolute hidden md:flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 rounded-2xl border-2 ${tech.color} backdrop-blur-sm shadow-lg transition-all hover:scale-110 hover:rotate-6 cursor-pointer ${tech.position} ${isLoaded ? 'animate-fadeInScale' : 'opacity-0 scale-0'
                        }`}
                    style={{
                        animation: isLoaded ? `fadeInScale 0.6s ease-out forwards ${index * 0.15 + 1.2}s, float 6s ease-in-out infinite ${index * 0.15 + 1.8}s` : 'none',
                    }}
                    title={tech.name}
                >
                    <span className="text-3xl lg:text-4xl">{tech.icon}</span>
                </div>
            ))}

            {/* Localized Headline Gradient Glow */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[600px] h-[400px] bg-linear-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 blur-[130px] rounded-full z-0 transition-opacity duration-1000 ${isLoaded ? 'opacity-100 animate-pulse-slow' : 'opacity-0'}`}></div>

            {/* Top Greeting */}
            <div
                className={`mb-8 md:mb-12 relative z-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                    }`}
            >
                <p className="text-sm tracking-tight text-muted-foreground md:text-base lg:text-lg">
                    👋, my name is <span className="text-foreground font-semibold">Siddhesh Moon</span> and I am a
                </p>
            </div>

            {/* Main Headline */}
            <div className="relative flex flex-col items-center z-10">
                <h1
                    className={`text-6xl font-bold tracking-tighter sm:text-7xl md:text-8xl lg:text-[9rem] flex flex-wrap justify-center items-center gap-x-4 md:gap-x-6 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    <span className="bg-clip-text text-transparent bg-linear-to-r from-foreground via-foreground/90 to-foreground/80">
                        Full Stack
                    </span>
                    <span
                        className={`inline-flex items-center justify-center w-12 h-12 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full border-2 border-foreground bg-foreground text-background transition-all hover:scale-110 hover:rotate-12 cursor-pointer shadow-lg ${isLoaded ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 rotate-180'
                            }`}
                        style={{ transitionDelay: '0.4s', transitionDuration: '0.8s' }}
                    >
                        <ArrowUpRight className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16" />
                    </span>
                </h1>

                <h2
                    className={`text-6xl font-bold tracking-tighter text-outline sm:text-7xl md:text-8xl lg:text-[9rem] -mt-2 md:-mt-6 lg:-mt-10 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    Developer
                </h2>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    25% {
                        transform: translateY(-20px) rotate(5deg);
                    }
                    50% {
                        transform: translateY(-10px) rotate(-5deg);
                    }
                    75% {
                        transform: translateY(-15px) rotate(3deg);
                    }
                }

                @keyframes fadeInScale {
                    0% {
                        opacity: 0;
                        transform: scale(0) rotate(-180deg);
                    }
                    60% {
                        transform: scale(1.1) rotate(10deg);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1) rotate(0deg);
                    }
                }

                @keyframes pulse-slow {
                    0%, 100% {
                        opacity: 0.5;
                        transform: translate(-50%, -50%) scale(1);
                    }
                    50% {
                        opacity: 0.8;
                        transform: translate(-50%, -50%) scale(1.1);
                    }
                }

                .animate-pulse-slow {
                    animation: pulse-slow 8s ease-in-out infinite;
                }
            `}</style>
        </section>
    )
}

export default Hero