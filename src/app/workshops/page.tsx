"use client";

import { motion } from "framer-motion";
import {
    BookOpen,
    Users,
    Calendar,
    MapPin,
    CheckCircle2,
    Clock,
    ChevronRight,
    MoreVertical,
    Plus,
    Filter,
    Search,
    Zap
} from "lucide-react";
import ManagementLayout from "@/components/Layout";
import { cn } from "@/lib/utils";

const cohorts = [
    { id: 'SFL-KIG-25', name: 'Storytelling for Leadership', location: 'Kigali, Rwanda', date: 'Jan 12-14, 2026', participants: 24, status: 'Active', color: 'bg-orange-500' },
    { id: 'PD-MSA-26', name: 'Professional Development', location: 'Mombasa, Kenya', date: 'Jan 10-15, 2026', participants: 18, status: 'Completed', color: 'bg-emerald-500' },
    { id: 'SFL-KAM-24', name: 'Storytelling for Leadership', location: 'Kampala, Uganda', date: 'Jan 08-10, 2026', participants: 30, status: 'Auditing', color: 'bg-amber-500' },
    { id: 'SFL-RWA-26', name: 'Storytelling for Leadership', location: 'Musanze, Rwanda', date: 'Jan 05-07, 2026', participants: 12, status: 'Planned', color: 'bg-blue-500' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
} as const;

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 200 } }
} as const;

export default function WorkshopsV4() {
    return (
        <ManagementLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-12 pb-20"
            >
                {/* Header */}
                <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-2.5 h-2.5 bg-resonate-orange rounded-full animate-ping" />
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Program Delivery</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Cohort Hubs</h1>
                        <p className="text-slate-400 text-xl font-medium mt-3">Orchestrating strategic storytelling sessions across all Hubs.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all flex items-center gap-3 backdrop-blur-xl">
                            <Calendar className="h-5 w-5" />
                            Regional_Calendar
                        </button>
                        <button className="px-8 py-5 bg-resonate-orange text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-resonate-orange/20 hover:scale-105 transition-all flex items-center gap-3">
                            <Plus className="h-5 w-5" />
                            Launch_Cohort
                        </button>
                    </div>
                </motion.div>

                {/* Search & Filter */}
                <motion.div variants={itemVariants} className="flex flex-wrap gap-6 items-center p-8 bg-[#1e293b]/60 border border-white/20 rounded-[3rem] backdrop-blur-3xl shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-1 bg-resonate-orange/50 blur-sm" />
                    <div className="flex-1 min-w-[300px] relative group">
                        <Search className="absolute left-8 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-600 group-focus-within:text-resonate-orange transition-all" />
                        <input
                            type="text"
                            placeholder="Find cohort by location or program name..."
                            className="w-full bg-[#0a0f1e]/80 border border-white/10 rounded-[1.8rem] py-5 pl-20 pr-8 text-sm font-bold text-white placeholder:text-slate-700 focus:outline-none focus:border-resonate-orange/40 transition-all shadow-inner"
                        />
                    </div>
                    <button className="p-5 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white hover:bg-resonate-orange/10 hover:border-resonate-orange/30 transition-all shadow-lg">
                        <Filter className="h-6 w-6" />
                    </button>
                </motion.div>

                {/* Cohort Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {cohorts.map((cohort, i) => (
                        <motion.div
                            key={cohort.id}
                            variants={itemVariants}
                            whileHover={{ y: -8, scale: 1.01 }}
                            className="bg-[#1e293b]/60 border border-white/20 rounded-[4rem] p-10 md:p-12 backdrop-blur-3xl relative overflow-hidden group shadow-2xl"
                        >
                            <div className={cn("absolute top-0 left-0 w-2 h-full opacity-60 transition-opacity group-hover:opacity-100", cohort.color)} />
                            <div className="absolute top-0 right-0 p-10">
                                <button className="p-3 bg-white/5 border border-white/10 rounded-2xl text-slate-600 hover:text-white hover:bg-white/10 transition-all">
                                    <MoreVertical className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-10">
                                    <div className={cn("px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border shadow-lg",
                                        cohort.status === 'Completed' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                            cohort.status === 'Active' ? "bg-resonate-orange/10 text-resonate-orange border-resonate-orange/30" :
                                                "bg-slate-500/10 text-slate-400 border-white/10"
                                    )}>
                                        {cohort.status === 'Active' && <span className="inline-block w-2 h-2 bg-resonate-orange rounded-full animate-ping mr-2.5" />}
                                        {cohort.status}
                                    </div>
                                    <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] font-mono">{cohort.id}</span>
                                </div>

                                <h3 className="text-3xl font-black text-white tracking-tighter mb-10 leading-none group-hover:text-resonate-orange transition-colors duration-500">{cohort.name}</h3>

                                <div className="grid grid-cols-2 gap-10 mb-12">
                                    <div className="space-y-2">
                                        <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2.5">
                                            <MapPin className="h-3.5 w-3.5" /> Site_Location
                                        </p>
                                        <p className="text-base font-bold text-slate-200">{cohort.location}</p>
                                    </div>
                                    <div className="space-y-2 text-right">
                                        <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2.5 justify-end">
                                            <Calendar className="h-3.5 w-3.5" /> Mission_Window
                                        </p>
                                        <p className="text-base font-bold text-slate-200">{cohort.date}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-10 border-t border-white/10">
                                    <div className="flex items-center gap-4">
                                        <div className="flex -space-x-3">
                                            {[1, 2, 3].map(j => (
                                                <div key={j} className="w-10 h-10 rounded-2xl border-4 border-[#0a0f1e] bg-slate-800 flex items-center justify-center text-[10px] font-black text-white shadow-xl">
                                                    {j}
                                                </div>
                                            ))}
                                        </div>
                                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{cohort.participants} Registered</span>
                                    </div>

                                    <button className="flex items-center gap-3 group text-[11px] font-black text-white uppercase tracking-[0.3em] hover:text-resonate-orange transition-all duration-500 relative">
                                        <span className="relative z-10">Manage HUB</span>
                                        <motion.div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-resonate-orange group-hover:border-resonate-orange transition-all">
                                            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                        </motion.div>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {/* Add New Placeholder Dashboard Item */}
                    <motion.div
                        variants={itemVariants}
                        className="border-2 border-dashed border-white/10 rounded-[4rem] p-12 flex flex-col items-center justify-center group cursor-pointer hover:border-resonate-orange/40 hover:bg-resonate-orange/[0.02] transition-all shadow-xl"
                    >
                        <div className="p-8 bg-white/5 rounded-[2.5rem] text-slate-700 group-hover:text-resonate-orange group-hover:scale-110 transition-all mb-6 border border-white/5">
                            <Plus className="h-12 w-12" />
                        </div>
                        <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Initialize Mission Hub</p>
                    </motion.div>
                </div>
            </motion.div>
        </ManagementLayout>
    );
}
