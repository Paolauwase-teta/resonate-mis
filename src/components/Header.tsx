"use client";

import { Bell, Search, Settings2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Header() {
    return (
        <div className="flex items-center gap-8 pr-2">
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase text-emerald-500 tracking-widest">System Operational</span>
            </div>

            <div className="flex items-center gap-4">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative p-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/10"
                >
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-3 right-3.5 w-2 h-2 bg-resonate-orange rounded-full border-2 border-slate-950 animate-pulse"></span>
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/10"
                >
                    <Settings2 className="h-5 w-5" />
                </motion.button>

                <div className="h-10 w-px bg-white/10 mx-2 hidden md:block" />

                <div className="flex items-center gap-4 pl-2">
                    <div className="hidden md:flex flex-col items-end">
                        <p className="text-sm font-black text-white leading-none">Angelique Mukandoli</p>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1 group">
                            <span className="text-resonate-orange font-black">●</span> Rwanda Country Lead
                        </p>
                    </div>
                    <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-12 h-12 rounded-2xl border-2 border-white/10 p-0.5 bg-gradient-to-tr from-slate-800 to-slate-900 group cursor-pointer overflow-hidden"
                    >
                        <div className="w-full h-full bg-slate-950 rounded-[0.9rem] flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-resonate-orange/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="text-xs font-black text-white relative z-10 transition-transform group-hover:scale-110">AM</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
