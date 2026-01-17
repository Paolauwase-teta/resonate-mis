"use client";

import { motion } from "framer-motion";
import {
    ClipboardList,
    User,
    MapPin,
    BookOpen,
    Target,
    Save,
    CheckCircle2,
    AlertCircle,
    HelpCircle,
    Calendar,
    Sparkles
} from "lucide-react";
import ManagementLayout from "@/components/Layout";
import { useState } from "react";
import { cn } from "@/lib/utils";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
} as const;

const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 200 } }
} as const;

export default function SurveyEntry() {
    const [activeStep, setActiveStep] = useState(1);

    return (
        <ManagementLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-6xl mx-auto space-y-12 pb-24"
            >
                {/* Entry Header */}
                <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <Sparkles className="h-4 w-4 text-resonate-orange" />
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">M&E Protocol Core</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none mb-6">Mission Entry</h1>
                        <p className="text-slate-400 text-xl font-medium leading-relaxed">
                            Securely record survey outcomes with RCT-grade precision. Powering the Resonate impact engine.
                        </p>
                    </div>

                    <div className="flex bg-[#1e293b]/60 border border-white/20 p-2.5 rounded-[2rem] backdrop-blur-3xl shadow-2xl">
                        {[1, 2, 3].map(step => (
                            <div key={step} className={cn(
                                "flex items-center gap-3 px-8 py-3.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all",
                                activeStep === step ? "bg-white/10 text-white shadow-xl" : "text-slate-600"
                            )}>
                                <span className={cn(
                                    "w-6 h-6 rounded-lg flex items-center justify-center border transition-all",
                                    activeStep === step ? "bg-resonate-orange border-resonate-orange text-white shadow-[0_0_15px_rgba(251,113,59,0.5)]" : "border-slate-800 text-slate-800"
                                )}>{step}</span>
                                Step_{step}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Survey Bento Grid Form */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Primary Inputs */}
                    <motion.div variants={itemVariants} className="lg:col-span-8 space-y-10">
                        <div className="bg-[#1e293b]/60 p-12 rounded-[4rem] border border-white/20 backdrop-blur-3xl shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-resonate-orange/5 rounded-full blur-[100px] pointer-events-none" />
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-12 flex items-center gap-4">
                                <div className="p-3 bg-resonate-orange/20 rounded-2xl border border-resonate-orange/20">
                                    <User className="h-7 w-7 text-resonate-orange" />
                                </div>
                                Participant Identity
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-1">Search Identifier</label>
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            placeholder="Enter Name or Mission ID..."
                                            className="w-full bg-[#0a0f1e]/80 border border-white/10 rounded-[1.8rem] py-5 px-8 text-sm font-bold text-white placeholder:text-slate-600 focus:outline-none focus:border-resonate-orange/50 transition-all focus:bg-[#0a0f1e] shadow-inner"
                                        />
                                        <div className="absolute inset-0 rounded-[1.8rem] bg-resonate-orange/5 opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity" />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-1">Strategic Cohort</label>
                                    <select className="w-full bg-[#0a0f1e]/80 border border-white/10 rounded-[1.8rem] py-5 px-8 text-sm font-bold text-white focus:outline-none focus:border-resonate-orange/50 transition-all cursor-pointer appearance-none shadow-inner">
                                        <option>SFL-KIG-2025-04 (Kigali)</option>
                                        <option>PD-MSA-2026-01 (Mombasa)</option>
                                        <option>GIRA-2025-09 (Musanze)</option>
                                    </select>
                                </div>

                                <div className="space-y-4 md:col-span-2">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-1">Field Observations</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Record high-fidelity observations from the session..."
                                        className="w-full bg-[#0a0f1e]/80 border border-white/10 rounded-[2.8rem] py-8 px-10 text-sm font-bold text-white placeholder:text-slate-600 focus:outline-none focus:border-resonate-orange/50 transition-all focus:bg-[#0a0f1e] shadow-inner"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#1e293b]/40 p-12 rounded-[4rem] border border-white/20 backdrop-blur-3xl shadow-2xl">
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-12 flex items-center gap-4">
                                <div className="p-3 bg-emerald-500/20 rounded-2xl border border-emerald-500/20">
                                    <Target className="h-7 w-7 text-emerald-400" />
                                </div>
                                Strategic Evaluation
                            </h3>

                            <div className="space-y-12">
                                {['Self-Confidence', 'Community Voice', 'Goal Actualization'].map(metric => (
                                    <div key={metric} className="group cursor-pointer">
                                        <div className="flex justify-between items-end mb-5 px-2">
                                            <div>
                                                <h4 className="text-base font-black text-white uppercase tracking-tight">{metric}</h4>
                                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-1">Post-Workshop Assessment Delta</p>
                                            </div>
                                            <span className="text-emerald-400 text-2xl font-black tracking-tighter drop-shadow-lg">8.5 / <span className="text-slate-600 text-sm">10.0</span></span>
                                        </div>
                                        <div className="relative h-4 w-full bg-[#0a0f1e] border border-white/10 rounded-full overflow-hidden shadow-inner">
                                            <div className="absolute inset-y-0 left-0 w-[85%] bg-gradient-to-r from-resonate-orange to-resonate-accent rounded-full shadow-[0_0_20px_rgba(251,113,59,0.3)]" />
                                            <input type="range" className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Guidelines Column */}
                    <motion.div variants={itemVariants} className="lg:col-span-4 space-y-10">
                        <div className="bg-[#1e293b]/60 border border-white/20 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group backdrop-blur-3xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] group-hover:bg-emerald-500/10 transition-colors" />
                            <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                                Integrity Audit
                            </h4>
                            <div className="space-y-10">
                                {[
                                    { title: 'Source Verification', desc: 'ID match with Hub Participant record.', status: 'Ready' },
                                    { title: 'Outlier Detection', desc: 'Notify HQ if delta exceeds 6.0 points.', status: 'Active' },
                                    { title: 'Sync Window', desc: 'Data must be uploaded within 48h.', status: 'Ready' },
                                ].map(rule => (
                                    <div key={rule.title} className="flex gap-5">
                                        <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 shadow-[0_0_12px_#10b981]" />
                                        <div>
                                            <p className="text-sm font-black text-white mb-2">{rule.title}</p>
                                            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">{rule.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full mt-14 py-6 bg-resonate-orange text-white font-black text-[11px] uppercase tracking-widest rounded-2xl shadow-2xl shadow-resonate-orange/30 hover:scale-[1.03] transition-all">
                                Finalize Entry Sync
                            </button>
                        </div>

                        <div className="bg-[#1e293b]/30 border border-white/20 p-12 rounded-[3.5rem] text-center backdrop-blur-xl">
                            <div className="w-20 h-20 bg-[#0a0f1e] border border-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                                <HelpCircle className="h-10 w-10 text-slate-600" />
                            </div>
                            <p className="text-base font-black text-white mb-3">Field Systems Support</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] leading-relaxed">Central Ops Lead <br /> Available 08:00 - 17:00 CAT</p>
                            <button className="mt-8 text-[11px] font-black text-resonate-orange uppercase tracking-[0.3em] underline decoration-resonate-orange/30 underline-offset-8 hover:decoration-resonate-orange transition-all">
                                View Data Protocol
                            </button>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </ManagementLayout>
    );
}
