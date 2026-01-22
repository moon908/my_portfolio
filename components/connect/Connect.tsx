"use client"
import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Github, Linkedin, Twitter, MessageSquare, User, AtSign, ArrowUpRight } from 'lucide-react'
import emailjs from "@emailjs/browser";
import { supabase } from "@/lib/supabase";



const Connect = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        message: ''
    })

    const formRef = useRef<HTMLFormElement>(null);

    const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formRef.current) return;

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            alert("Failed to send message. please contact by details given below.");
            console.error("Missing EmailJS keys:", { serviceId, templateId, publicKey });
            return;
        }

        try {
            // Send Email via EmailJS
            const result = await emailjs.sendForm(
                serviceId,
                templateId,
                formRef.current,
                publicKey
            );
            console.log("EmailJS Result:", result.text);

            if (supabase) {
                const { error: supabaseError } = await supabase
                    .from('Portfolio')
                    .insert([
                        {
                            name: formState.name,
                            email: formState.email,
                            message: formState.message,
                            created_at: new Date().toISOString()
                        }
                    ]);

                if (supabaseError) {
                    console.error("Supabase Error:", supabaseError);
                } else {
                    console.log("Data inserted into Supabase successfully");
                }
            } else {
                console.warn("Supabase client not initialized. Skipping database insertion.");
            }

            alert("Message sent successfully!");
            formRef.current.reset();
            setFormState({ name: '', email: '', message: '' });
        } catch (err) {
            alert("Failed to send message. Check console for details.");
            console.error("Error:", err);
        }
    };

    return (
        <section id="connect" className="relative py-24 md:py-40 bg-background overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">

                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                    {/* Left Side: Info & Socials */}
                    <div className="w-full lg:w-5/12 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase tracking-widest text-muted-foreground border border-border">
                                <MessageSquare className="w-3 h-3" />
                                Contact
                            </div>
                            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
                                Let&apos;s <span className="text-outline">Create</span> Something Bold.
                            </h2>
                            <p className="text-xl text-muted-foreground leading-relaxed font-light max-w-md">
                                Want to HIRE , want to build Something BIG or just want to say hi? I&apos;m always open to discussing new projects, creative ideas, or being part of your visions.
                            </p>
                        </motion.div>

                        {/* Contact Info */}
                        <div className="space-y-6">
                            <motion.a
                                href="mailto:siddheshmoon908@gmail.com"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="flex items-center gap-4 group cursor-pointer"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-foreground/5 border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all duration-500">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Me</p>
                                    <p className="text-lg font-bold tracking-tight">siddheshmoon908@gmail.com</p>
                                </div>
                            </motion.a>

                            {/* Social Links */}
                            <div className="flex items-center gap-4 pt-4">
                                {[
                                    { icon: <Github className="w-5 h-5" />, href: "https://github.com/moon908", label: "Github" },
                                    { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/siddhesh-moon-0b17b6201/", label: "LinkedIn" },
                                    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" }
                                ].map((social, i) => (
                                    <motion.a
                                        key={i}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + (i * 0.1) }}
                                        whileHover={{ y: -5 }}
                                        className="w-12 h-12 rounded-2xl bg-foreground/5 border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-500 shadow-sm"
                                        title={social.label}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-7/12"
                    >
                        <form
                            ref={formRef}
                            onSubmit={sendEmail}
                            className="relative group p-8 md:p-12 rounded-[2.5rem] bg-secondary/30 border border-border backdrop-blur-sm shadow-2xl overflow-hidden"
                        >
                            {/* Animated background glow inside form */}
                            <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-blue-500/5 blur-[120px] rounded-full pointer-events-none group-hover:bg-blue-500/10 transition-colors duration-1000"></div>

                            <div className="relative z-10 space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Name Field */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Your Name</label>
                                        <div className="relative group/input">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within/input:text-foreground transition-colors">
                                                <User className="w-4 h-4" />
                                            </span>
                                            <input
                                                type="text"
                                                name="from_name"
                                                required
                                                placeholder="name xyz"
                                                className="w-full bg-background/50 border border-border rounded-2xl py-4 pl-12 pr-4 outline-hidden focus:border-foreground/20 focus:ring-4 focus:ring-foreground/5 transition-all text-sm font-medium"
                                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Email Field */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                                        <div className="relative group/input">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within/input:text-foreground transition-colors">
                                                <AtSign className="w-4 h-4" />
                                            </span>
                                            <input
                                                type="email"
                                                name="from_email"
                                                required
                                                placeholder="xyz@example.com"
                                                className="w-full bg-background/50 border border-border rounded-2xl py-4 pl-12 pr-4 outline-hidden focus:border-foreground/20 focus:ring-4 focus:ring-foreground/5 transition-all text-sm font-medium"
                                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Message Field */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Your Message</label>
                                    <textarea
                                        rows={5}
                                        name="message"
                                        required
                                        placeholder="Hello, I'd like to talk about..."
                                        className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-hidden focus:border-foreground/20 focus:ring-4 focus:ring-foreground/5 transition-all text-sm font-medium resize-none"
                                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                    ></textarea>
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full py-5 bg-foreground text-background rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl hover:shadow-foreground/10 transition-all group/btn"
                                >
                                    Send Message
                                    <Send className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Background Text Decor */}
            <div className="absolute top-1/2 left-[-5%] text-[15rem] font-bold text-foreground/2 pointer-events-none select-none uppercase tracking-tighter -rotate-90 origin-center -translate-y-1/2">
                Connect
            </div>

            {/* Subtle floating elements */}
            <div className="absolute top-20 right-[10%] w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full animate-pulse-slow"></div>
            <div className="absolute bottom-20 left-[10%] w-64 h-64 bg-purple-500/5 blur-[100px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </section>
    )
}

export default Connect