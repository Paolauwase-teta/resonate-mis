"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function ImpactMap() {
    const regions = [
        { id: 'rw', name: 'Rwanda', x: '45%', y: '50%', cohorts: 24, impact: 8.9 },
        { id: 'ug', name: 'Uganda', x: '55%', y: '30%', cohorts: 12, impact: 8.4 },
        { id: 'ke', name: 'Kenya', x: '75%', y: '40%', cohorts: 6, impact: 9.1 },
    ];

    return (
        <div className="relative w-full h-[320px] bg-[#0a0f1e]/60 rounded-[3rem] border border-white/20 overflow-hidden group shadow-2xl backdrop-blur-3xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-resonate-orange/10 via-transparent to-resonate-accent/5" />

            {/* Stylized SVG Map Mockup - High Fidelity */}
            <svg className="w-full h-full opacity-30 transition-all duration-1000 group-hover:opacity-50 group-hover:scale-105" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M300 100 Q 350 50, 400 100 T 500 150 T 600 200 T 700 250" stroke="white" strokeWidth="1" strokeDasharray="10 10" />
                <circle cx="400" cy="200" r="180" stroke="#fb713b" strokeWidth="0.5" strokeDasharray="20 20" className="animate-spin-slow" style={{ animationDuration: '60s' }} />
                <circle cx="400" cy="200" r="120" stroke="white" strokeWidth="0.5" strokeDasharray="15 15" className="animate-spin-slow-reverse" style={{ animationDuration: '40s' }} />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                    <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.6em] mb-3">Global Infrastructure</p>
                    <h4 className="text-2xl font-black text-white tracking-[0.2em] leading-none drop-shadow-2xl">EAST AFRICA COMMAND</h4>
                </div>
            </div>

            {regions.map((region) => (
                <motion.div
                    key={region.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 + Math.random(), type: "spring", stiffness: 100 }}
                    style={{ left: region.x, top: region.y }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group/pin cursor-pointer z-30 pointer-events-auto"
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-resonate-orange rounded-full blur-xl opacity-0 group-hover/pin:opacity-60 transition-opacity animate-pulse scale-150" />
                        <div className="w-5 h-5 bg-resonate-orange rounded-full border-[6px] border-[#0a0f1e] relative z-10 shadow-[0_0_20px_rgba(251,113,59,0.5)] group-hover/pin:scale-125 transition-transform" />

                        {/* Hover Tooltip - Premium V5 */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 opacity-0 group-hover/pin:opacity-100 transition-all duration-500 pointer-events-none translate-y-4 group-hover/pin:translate-y-0">
                            <div className="bg-[#0a0f1e] border border-white/20 p-6 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-3xl min-w-[200px]">
                                <p className="text-[11px] font-black text-resonate-orange uppercase tracking-[0.3em] mb-4">{region.name} HUB</p>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                        <p className="text-[9px] font-black text-slate-500 uppercase">Cohorts</p>
                                        <p className="text-xl font-black text-white">{region.cohorts}</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-[9px] font-black text-slate-500 uppercase">Impact</p>
                                        <p className="text-xl font-black text-emerald-400">+{region.impact}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="w-4 h-4 bg-[#0a0f1e] border-r border-b border-white/20 rotate-45 transform -translate-y-2 translate-x-[92px]" />
                        </div>
                    </div>
                </motion.div>
            ))}

            <div className="absolute bottom-8 left-10 flex items-center gap-3">
                <div className="w-2 h-2 bg-resonate-orange rounded-full animate-ping" />
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] shadow-lg">Active Nodes Verified</span>
            </div>
        </div>
    );
}
