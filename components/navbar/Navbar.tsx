"use client"
import React, { useState, useEffect } from 'react'
import Link from 'next/link'

const Navbar = () => {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true)
        }, 200)
        return () => clearTimeout(timer)
    }, [])

    return (
        <div className='fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 overflow-hidden'>
            <nav
                className={`w-[95%] md:w-full max-w-7xl flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-md md:px-8 md:py-4 rounded-full border border-border shadow-lg transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                    }`}
            >
                {/* Logo area */}
                <div className='flex items-center'>
                    <Link href="/" className="text-xl font-bold tracking-tighter hover:scale-105 transition-transform">
                        SM.
                    </Link>
                </div>

                {/* Navigation links */}
                <ul className='hidden md:flex items-center gap-8'>
                    <li>
                        <Link href="/" className="text-sm font-medium hover:text-muted-foreground transition-colors">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="#about" className="text-sm font-medium hover:text-muted-foreground transition-colors">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="#projects" className="text-sm font-medium hover:text-muted-foreground transition-colors">
                            Projects
                        </Link>
                    </li>
                    <li>
                        <Link href="#contact" className="text-sm font-medium hover:text-muted-foreground transition-colors">
                            Contact
                        </Link>
                    </li>
                </ul>

                {/* Call to action or minimalist menu toggle */}
                <div className='flex items-center gap-4'>
                    <button className="px-4 py-2 md:px-5 md:py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest bg-foreground text-background rounded-full hover:scale-105 hover:shadow-xl transition-all">
                        Let's Talk
                    </button>
                </div>
            </nav>
        </div>
    )
}

export default Navbar