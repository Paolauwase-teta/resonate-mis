"use client";

import { motion } from "framer-motion";
import {
    Search,
    Filter,
    Plus,
    MoreHorizontal,
    Mail,
    MapPin,
    BadgeCheck,
    Building2,
    Calendar,
    ExternalLink
} from "lucide-react";
import ManagementLayout from "@/components/Layout";
import { cn } from "@/lib/utils";

const participants = [
    { id: 'PI-8241', name: 'Divine Kwizera', org: 'CARE Rwanda', cohort: 'SFL-KIG-25', enrolled: '2026-01-12', status: 'Post-Survey', impact: '+2.4' },
    { id: 'PI-8242', name: 'Amina Mutoni', org: 'UN Women', cohort: 'PD-MSA-26', enrolled: '2026-01-10', status: 'Follow-up', impact: '+3.1' },
    { id: 'PI-8243', name: 'Grace Rugwiro', org: 'ActionAid', cohort: 'SFL-KAM-24', enrolled: '2026-01-08', status: 'Pre-Survey', impact: '---' },
    { id: 'PI-8244', name: 'Beatrice Nyirahabimana', org: 'Girl Up', cohort: 'SFL-RWA-26', enrolled: '2026-01-05', status: 'Enrolled', impact: '---' },
    { id: 'PI-8245', name: 'Solange Ishimwe', org: 'CARE Rwanda', cohort: 'SFL-KIG-25', enrolled: '2026-01-02', status: 'Certified', impact: '+4.5' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
} as const;

const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 200 } }
} as const;

export default function ParticipantsHub() {
    return (
        <ManagementLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-12 pb-20"
            >
                {/* Header Section */}
                <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-2.5 h-2.5 bg-resonate-orange rounded-full animate-ping" />
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Resource Management</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Participant Hub</h1>
                        <p className="text-slate-400 text-xl font-medium mt-3">Managing 12,402 active leadership profiles across all Regional Hubs.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="flex-1 md:flex-none px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:text-white transition-all text-slate-400 backdrop-blur-xl">
                            Export Records
                        </button>
                        <button className="flex-1 md:flex-none px-8 py-5 bg-resonate-orange text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-resonate-orange/20 hover:scale-105 transition-all flex items-center justify-center gap-3">
                            <Plus className="h-5 w-5" />
                            New Participant
                        </button>
                    </div>
                </motion.div>

                {/* Filter Bar */}
                <motion.div variants={itemVariants} className="p-6 bg-[#1e293b]/60 border border-white/20 rounded-[3rem] backdrop-blur-3xl flex flex-wrap items-center gap-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-resonate-orange via-resonate-accent to-transparent opacity-50" />
                    <div className="flex-1 min-w-[300px] relative group">
                        <Search className="absolute left-8 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-500 group-focus-within:text-resonate-orange transition-all scale-90 group-focus-within:scale-100" />
                        <input
                            type="text"
                            placeholder="Search by name, mis_identifier, or partner organization..."
                            className="w-full bg-[#0a0f1e]/80 border border-white/10 rounded-[1.8rem] py-5 pl-20 pr-8 text-sm font-bold text-white placeholder:text-slate-700 focus:outline-none focus:border-resonate-orange/50 transition-all shadow-inner"
                        />
                    </div>
                    <button className="p-5 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white hover:bg-resonate-orange/10 hover:border-resonate-orange/30 transition-all shadow-lg active:scale-95">
                        <Filter className="h-6 w-6" />
                    </button>
                    <div className="h-12 w-px bg-white/10 mx-2 hidden lg:block" />
                    <div className="flex gap-2.5">
                        {['All', 'Active', 'Pending Audit', 'Certified'].map((tab) => (
                            <button key={tab} className={cn(
                                "px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all relative group/tab",
                                tab === 'All' ? "bg-resonate-orange text-white shadow-xl shadow-resonate-orange/20" : "text-slate-500 hover:text-white hover:bg-white/5"
                            )}>
                                {tab}
                                {tab === 'All' && <motion.div layoutId="tabUnderline" className="absolute -bottom-1 left-4 right-4 h-0.5 bg-white/50 rounded-full" />}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Dense Data Table */}
                <motion.div variants={itemVariants} className="bg-[#1e293b]/40 border border-white/20 rounded-[3.5rem] overflow-hidden backdrop-blur-3xl shadow-[0_50px_100px_-30px_rgba(0,0,0,0.8)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white/[0.05] border-b border-white/10">
                                <tr>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Participant Identifier</th>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Strategic Partner</th>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Protocol Status</th>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">M&E Delta</th>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] text-right">Ops</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.05]">
                                {participants.map((person) => (
                                    <tr key={person.id} className="group hover:bg-white/[0.02] transition-colors cursor-pointer">
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-5">
                                                <div className="w-14 h-14 bg-[#0a0f1e] border border-white/10 rounded-2xl flex items-center justify-center text-xs font-black text-slate-500 group-hover:text-resonate-orange group-hover:border-resonate-orange/40 transition-all shadow-inner">
                                                    {person.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <p className="text-base font-black text-white group-hover:text-resonate-orange transition-colors duration-300">{person.name}</p>
                                                    <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] mt-1 font-mono">{person.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate-300 flex items-center gap-3">
                                                    <Building2 className="h-4 w-4 text-slate-600" />
                                                    {person.org}
                                                </span>
                                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.1em] mt-2">{person.cohort}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <span className={cn(
                                                "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm",
                                                person.status === 'Certified' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                    person.status === 'Post-Survey' ? "bg-resonate-orange/10 text-resonate-orange border-resonate-orange/20" :
                                                        person.status === 'Audit' ? "bg-rose-500/10 text-rose-400 border-rose-500/20" :
                                                            "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                            )}>
                                                {person.status}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-3">
                                                <span className={cn(
                                                    "text-base font-black italic tracking-tighter",
                                                    person.impact.startsWith('+') ? "text-emerald-400" : "text-slate-600"
                                                )}>
                                                    {person.impact}
                                                </span>
                                                {person.impact !== '---' && <BadgeCheck className="h-5 w-5 text-emerald-400/30" />}
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-slate-500 hover:text-white hover:bg-white/10 transition-all">
                                                    <ExternalLink className="h-4 w-4" />
                                                </button>
                                                <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-slate-500 hover:text-white hover:bg-white/10 transition-all">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-10 bg-white/[0.02] border-t border-white/10 flex items-center justify-between">
                        <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.3em]">Showing_Metadata (5_of_12,402)</p>
                        <div className="flex gap-3">
                            {[1, 2, 3, '...', 124].map((p, i) => (
                                <button key={i} className={cn(
                                    "w-12 h-12 rounded-xl flex items-center justify-center text-[10px] font-black transition-all border",
                                    p === 1 ? "bg-resonate-orange border-resonate-orange text-white shadow-xl" : "text-slate-500 border-transparent hover:text-white hover:bg-white/5"
                                )}>
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </ManagementLayout>
    );
}
