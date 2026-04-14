"use client";

import { useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/data";

export default function ProjectClient({ slug }: { slug: string }) {
    const router = useRouter();
    const project = PROJECTS.find((p) => p.slug === slug);
    const containerRef = useRef(null);



    if (!project) {
        return (
            <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">
                Project not found. Loading...
            </div>
        );
    }

    return (
        <div ref={containerRef} className="min-h-screen bg-[#050505] text-white selection:bg-accent selection:text-white antialiased overflow-x-hidden">
            {/* Background Noise/Grid */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
            </div>
            <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.02]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
            </div>

            {/* Navbar Minimal */}
            <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-10 py-6 mix-blend-difference">
                <div className="max-w-[1920px] mx-auto flex items-center justify-between">
                    <Link href="/" className="text-xl font-bold tracking-tighter text-white font-display hover:text-accent transition-colors">
                        AUA.
                    </Link>

                    <button onClick={() => router.back()} className="group flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-white/40 group-hover:text-white transition-colors hidden sm:inline">Close_Case</span>
                        <div className="w-8 h-8 md:w-4 md:h-4 border border-white/20 flex items-center justify-center rounded-full group-hover:border-accent transition-colors">
                            <div className="w-2 h-2 md:w-1.5 md:h-1.5 bg-white group-hover:bg-accent transition-colors rounded-sm" />
                        </div>
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden flex flex-col justify-end pb-12 md:pb-20 px-6 md:px-10">
                <div className="absolute inset-0 z-0 select-none">
                    <video
                        src={project.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover opacity-60 grayscale"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
                </div>

                <div className="relative z-10 w-full max-w-[1920px] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 mb-4">
                            <div>
                                <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 block">
                                    [ PROJECT_DETAILS_{project.year} ]
                                </span>
                                <h1 className="font-display font-medium text-white text-[12vw] md:text-[8vw] leading-[0.85] tracking-[-0.04em] uppercase">
                                    {project.title.split(' ').map((word, i) => (
                                        <span key={i} className="block">{word}</span>
                                    ))}
                                </h1>
                            </div>
                            <div className="text-left md:text-right pb-2">
                                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest leading-relaxed">
                                    Category: <span className="text-white/60">{project.category}</span> <br />
                                    Status: <span className="text-accent">Completed</span>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="relative z-10 py-16 md:py-32 px-6 md:px-10 border-t border-white/5 bg-[#050505]">
                <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">

                    {/* Description & Process */}
                    <div className="md:col-span-8 flex flex-col gap-16 md:gap-24">
                        <div>
                            <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 md:mb-6 block">[ CONTEXT ]</span>
                            <h2 className="text-3xl md:text-5xl font-display uppercase text-white mb-6 md:mb-8 tracking-tight">
                                Контекст
                            </h2>
                            <p className="text-lg md:text-2xl font-light text-white/80 leading-relaxed max-w-3xl">
                                {project.description}
                            </p>
                        </div>

                        <div className="border-t border-white/10 pt-12 md:pt-16">
                            <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-4 md:mb-6 block">[ PRODUCTION_PROCESS ]</span>
                            <h2 className="text-3xl md:text-5xl font-display uppercase text-white mb-6 md:mb-8 tracking-tight">
                                Как это делалось
                            </h2>
                            <p className="text-base md:text-xl font-light text-white/60 leading-relaxed max-w-3xl">
                                {project.process}
                            </p>
                        </div>
                    </div>

                    {/* Credits Sidebar */}
                    <div className="md:col-span-4 lg:sticky lg:top-32 h-fit">
                        <div className="border border-white/10 p-6 md:p-8 bg-white/[0.02]">
                            <h3 className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-white mb-6 md:mb-8 border-b border-white/10 pb-4">
                                Credits
                            </h3>
                            <div className="flex flex-col gap-4 md:gap-6">
                                {project.credits && Object.entries(project.credits).map(([role, name]) => (
                                    <div key={role} className="flex justify-between items-baseline gap-4">
                                        <span className="text-[9px] md:text-[10px] font-mono text-white/40 uppercase tracking-widest">{role.replace('_', ' ')}</span>
                                        <span className="text-[11px] md:text-sm font-bold text-white uppercase tracking-wide text-right">{String(name)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/10">
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-accent rounded-full animate-pulse" />
                                    <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Client Approved</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section className="relative z-10 py-16 md:py-24 px-6 md:px-10 border-t border-white/5 bg-[#050505]">
                <div className="max-w-[1920px] mx-auto flex flex-col gap-8">
                    <div className="mb-4">
                        <span className="text-accent font-mono text-[9px] uppercase tracking-[0.4em] mb-2 block">[ VISUAL_EVIDENCE ]</span>
                        <h2 className="text-xl md:text-2xl font-display uppercase text-white tracking-widest">Галерея</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                        {project.gallery && project.gallery.map((img, idx) => (
                            <div key={idx} className={`relative overflow-hidden group aspect-[16/9] bg-white/5`}>
                                <img
                                    src={img}
                                    alt={`${project.title} shot ${idx}`}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 md:hover:scale-105 transform origin-center"
                                />
                                <div className="absolute inset-0 bg-black/20 md:group-hover:bg-transparent transition-colors pointer-events-none" />
                                {/* Technical Corners */}
                                <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/50 opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/50 opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/50 opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/50 opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                        ))}

                        {/* Full Width Image (Last one or special) */}
                        <div className="md:col-span-2 aspect-[16/9] md:aspect-[21/9] relative overflow-hidden group mt-4 md:mt-8 bg-white/5">
                            <video
                                src={project.video}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover grayscale opacity-80 md:group-hover:grayscale-0 md:group-hover:opacity-100 transition-all duration-700"
                            />
                            <div className="absolute top-4 left-4 text-[9px] font-mono text-white/50">[ FINAL_CUT_PREVIEW ]</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer Minimal */}
            <footer className="w-full bg-[#050505] border-t border-white/5 py-16 md:py-24 px-6 md:px-10 relative overflow-hidden flex justify-center">
                <Link href="/portfolio" className="group relative px-6 md:px-10 py-4 md:py-6 border border-white/20 hover:border-accent transition-all duration-500 w-full md:w-auto text-center">
                    <span className="relative z-10 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-white group-hover:text-accent transition-colors">
                        Back to Archive
                    </span>
                    <div className="absolute inset-0 bg-white/5 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
                </Link>
            </footer>
        </div>
    );
}
