"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

import { PROJECTS } from "@/lib/data";

const WORK_ITEMS = PROJECTS;

function WorkItem({ item, index }: { item: any; index: number }) {
    const [isHovered, setIsHovered] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (isHovered && videoRef.current) {
            videoRef.current.play().catch(() => { });
        } else if (videoRef.current) {
            videoRef.current.pause();
        }
    }, [isHovered]);

    return (
        <Link href={`/project/${item.title.toLowerCase().replace(/\s+/g, '-')}`} className="block">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative cursor-crosshair pb-8 md:pb-20"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
            >
                <div className={`relative overflow-hidden ${item.aspect} bg-white/5`}>
                    <motion.img
                        src={item.image}
                        alt={item.title}
                        animate={{ scale: isHovered ? 1.05 : 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:opacity-40"
                    />

                    <AnimatePresence>
                        {isHovered && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 z-10"
                            >
                                <video
                                    ref={videoRef}
                                    src={item.video}
                                    muted
                                    loop
                                    playsInline
                                    className="w-full h-full object-cover opacity-60 grayscale"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Technical Overlay */}
                    <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-accent rounded-full animate-pulse" />
                    </div>

                    <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 z-20 opacity-100 transition-opacity duration-300 pointer-events-none scale-75 md:scale-100 origin-bottom-left">
                        <span className="text-[9px] md:text-[10px] font-mono text-white/60 bg-black/50 backdrop-blur-md px-2 py-1 uppercase tracking-widest border border-white/10 group-hover:border-accent/50 transition-colors">
                            [{item.category}]
                        </span>
                    </div>
                </div>

                <div className="mt-4 md:mt-6 flex justify-between items-start md:items-end border-b border-white/10 pb-4 md:pb-6 group-hover:border-accent/50 transition-colors duration-500">
                    <div className="pr-4">
                        <h3 className="text-xl md:text-3xl font-display uppercase tracking-tight text-white mb-1 md:mb-2 group-hover:text-accent transition-colors duration-300 leading-tight">
                            {item.title}
                        </h3>
                        <p className="text-[9px] text-white/40 font-mono uppercase tracking-widest">
             /// {index < 9 ? `0${index + 1}` : index + 1}
                        </p>
                    </div>
                    <div className="shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                        <svg width="8" height="8" viewBox="0 0 10 10" fill="none" className="text-white transform group-hover:rotate-45 transition-transform duration-300 md:w-3 md:h-3">
                            <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}

export default function Portfolio() {
    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-accent selection:text-white antialiased">
            {/* Background Noise/Grid */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
            </div>
            <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.02]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
            </div>

            {/* Full styled Navbar */}
            <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-10 py-6 md:py-8 bg-[rgba(5,5,5,0.8)] backdrop-blur-md border-b border-white/5">
                <div className="max-w-[1920px] mx-auto flex items-center justify-between">
                    {/* Left: Logo */}
                    <div className="flex-1">
                        <Link href="/" className="text-xl font-bold tracking-tighter mix-blend-difference z-10 hover:text-accent transition-colors text-white font-display">
                            AUA.
                        </Link>
                    </div>

                    {/* Center: Navigation Links */}
                    <div className="hidden xl:flex items-center gap-6 xl:gap-8 flex-1 justify-center">
                        {[
                            { name: "Работы", href: "/#work" },
                            { name: "Подход", href: "/#approach" },
                            { name: "Направления", href: "/#services" },
                            { name: "Journal", href: "/#journal" },
                            { name: "Клиенты", href: "/#clients" },
                            { name: "Контакты", href: "/#footer" },
                        ].map((link) => (
                            <Link key={link.name} href={link.href} className="group relative text-[10px] uppercase tracking-[0.2em] font-medium text-white/50 hover:text-white transition-colors">
                                <span className="absolute -left-2 opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-accent">[</span>
                                {link.name}
                                <span className="absolute -right-2 opacity-0 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-accent">]</span>
                            </Link>
                        ))}
                    </div>

                    {/* Right: Close Button */}
                    <div className="flex-1 flex justify-end">
                        <Link href="/" className="group flex items-center gap-2 px-4 md:px-6 py-2 border border-white/20 hover:border-accent transition-colors">
                            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-medium text-white group-hover:text-accent transition-colors">Close</span>
                            <div className="w-1.5 h-1.5 bg-white group-hover:bg-accent transition-colors rounded-sm" />
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Header */}
            <header className="pt-32 md:pt-48 pb-8 md:pb-10 px-6 md:px-10 relative z-10 border-b border-white/5">
                <div className="max-w-[1920px] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 block">[ FULL_ACCESS ]</span>
                        <h1 className="text-4xl md:text-8xl font-display font-medium uppercase tracking-tighter text-white mb-4 md:mb-8">
                            Archive <span className="text-white/20">/</span> Works
                        </h1>
                    </motion.div>
                </div>
            </header>

            {/* Grid */}
            <section className="relative z-10 px-4 md:px-10 py-8 md:py-12">
                <div className="max-w-[1920px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-8 md:gap-y-12">
                    {WORK_ITEMS.map((item, index) => (
                        <WorkItem key={`${item.title}-${index}`} item={item} index={index} />
                    ))}
                </div>
            </section>

            {/* Footer Minimal */}
            <footer className="w-full bg-[#050505] border-t border-white/5 py-10 px-6 md:px-10 relative overflow-hidden">
                <div className="max-w-[1920px] mx-auto flex justify-between items-center text-[9px] md:text-[10px] font-mono text-white/20 uppercase tracking-widest">
                    <span>AUA Agency © 2024</span>
                    <span>[ END_OF_ARCHIVE ]</span>
                </div>
            </footer>
        </div>
    );
}
