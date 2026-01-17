"use client";

import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Menu, X, Command } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ManagementLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="flex h-screen bg-[#0a0f1e] text-white overflow-hidden relative font-sans">
            {/* V5 Vibrant Midnight Aurora mesh */}
            <div className="absolute top-[-20%] right-[-10%] w-[1200px] h-[1200px] bg-sky-500/15 rounded-full blur-[180px] pointer-events-none animate-pulse duration-[10s]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[1000px] h-[1000px] bg-resonate-orange/15 rounded-full blur-[180px] pointer-events-none animate-pulse duration-[15s]" />
            <div className="absolute top-[20%] left-[10%] w-[700px] h-[700px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 pointer-events-none mix-blend-overlay" />

            {/* Desktop Sidebar (Floating Style) */}
            <aside className="fixed inset-y-0 left-0 w-80 hidden lg:block p-6 z-40">
                <Sidebar className="rounded-[3rem] shadow-2xl shadow-black/50 overflow-hidden border border-white/5" />
            </aside>

            {/* Mobile Drawer Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-xl z-50 lg:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="absolute inset-y-0 left-0 w-80 bg-slate-950 shadow-2xl"
                            onClick={e => e.stopPropagation()}
                        >
                            <Sidebar onClose={() => setIsMobileMenuOpen(false)} className="border-none" />
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="absolute top-6 right-6 p-3 bg-white/5 rounded-2xl text-slate-400 hover:text-white border border-white/10"
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex items-start justify-center flex-1 lg:pl-80 overflow-hidden relative">
                <div className="flex flex-col flex-1 h-screen overflow-hidden">
                    {/* Top Bar for Desktop/Mobile */}
                    <header className={`h-24 px-8 flex items-center justify-between transition-all duration-500 z-30 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5' : ''}`}>
                        <div className="flex items-center gap-4 lg:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                className="p-3 bg-white/5 rounded-2xl text-white hover:bg-white/10 border border-white/10 transition-all active:scale-95"
                            >
                                <Menu className="h-6 w-6" />
                            </button>
                            <div className="flex items-center gap-2">
                                <img src="/logo.png" alt="Resonate Logo" className="h-6 w-auto brightness-0 invert" />
                            </div>
                        </div>

                        {/* Dynamic Command Search (Desktop Only Placeholder) */}
                        <div className="hidden lg:flex items-center gap-3 px-5 py-3 bg-white/5 border border-white/10 rounded-2xl w-96 group hover:border-resonate-orange/50 transition-all cursor-text">
                            <Command className="h-4 w-4 text-slate-500" />
                            <span className="text-xs font-bold text-slate-500">Quick focus search...</span>
                            <span className="ml-auto text-[10px] font-black text-slate-600 bg-slate-900 px-2 py-0.5 rounded-md border border-white/5 tracking-tighter">⌘K</span>
                        </div>

                        <Header />
                    </header>

                    <main className="flex-1 overflow-y-auto p-4 md:p-10 scrollbar-hide">
                        <div className="w-full h-full">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
