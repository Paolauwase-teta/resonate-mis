"use client";

import { motion } from "framer-motion";
import {
    History,
    Search,
    Filter,
    Download,
    Calendar,
    ChevronRight,
    SearchX,
    BadgeCheck,
    Clock,
    User,
    ArrowUpRight,
    Sparkles
} from "lucide-react";
import ManagementLayout from "@/components/Layout";
import { cn } from "@/lib/utils";
import { useState } from "react";

const historicalLogs = [
    { id: 'LOG-1240', user: 'Divine Kwizera', action: 'Survey_Sync_Complete', time: '2026-01-16 14:20', cohort: 'SFL-KIG-25', status: 'Verified', impact: '+2.4' },
    { id: 'LOG-1239', user: 'Amina Mutoni', action: 'Participant_Migration', time: '2026-01-16 12:45', cohort: 'PD-MSA-26', status: 'Audit', impact: '---' },
    { id: 'LOG-1238', user: 'Grace Rugwiro', action: 'Field_Protocol_Init', time: '2026-01-16 11:30', cohort: 'SFL-KAM-24', status: 'Verified', impact: '---' },
    { id: 'LOG-1237', user: 'System_Auto', action: 'Cloud_Backup_Success', time: '2026-01-16 09:00', cohort: 'GLOBAL', status: 'Stable', impact: '---' },
    { id: 'LOG-1236', user: 'Solange Ishimwe', action: 'Survey_Sync_Complete', time: '2026-01-15 17:40', cohort: 'SFL-RWA-26', status: 'Verified', impact: '+4.5' },
    { id: 'LOG-1235', user: 'Angelique M.', action: 'Cohort_Hub_Finalized', time: '2026-01-15 16:15', cohort: 'SFL-KIG-25', status: 'Verified', impact: '---' },
    { id: 'LOG-1234', user: 'System_Auto', action: 'M&E_Delta_Calculation', time: '2026-01-15 12:00', cohort: 'SFL-KIG-25', status: 'Stable', impact: '+12.4%' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
} as const;

const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 200 } }
} as const;

export default function HistoricalLogs() {
    const [search, setSearch] = useState("");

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
                            <Clock className="h-5 w-5 text-resonate-orange animate-pulse" />
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Audit & Operations</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Historical Logs</h1>
                        <p className="text-slate-400 text-xl font-medium mt-3">Comprehensive audit trail of all M&E activities and field protocols.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="flex-1 md:flex-none px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:text-white transition-all text-slate-400 backdrop-blur-xl flex items-center gap-3">
                            <Download className="h-4 w-4" />
                            Intelligence_Export
                        </button>
                    </div>
                </motion.div>

                {/* Search & Filter Bar */}
                <motion.div variants={itemVariants} className="p-6 bg-[#1e293b]/60 border border-white/20 rounded-[3rem] backdrop-blur-3xl flex flex-wrap items-center gap-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-resonate-orange via-resonate-accent to-transparent opacity-50" />
                    <div className="flex-1 min-w-[300px] relative group">
                        <Search className="absolute left-8 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-500 group-focus-within:text-resonate-orange transition-all scale-90" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Filter by action, user, or cohort_id..."
                            className="w-full bg-[#0a0f1e]/80 border border-white/10 rounded-[1.8rem] py-5 pl-20 pr-8 text-sm font-bold text-white placeholder:text-slate-700 focus:outline-none focus:border-resonate-orange/50 transition-all shadow-inner"
                        />
                    </div>
                    <button className="p-5 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white transition-all shadow-lg">
                        <Filter className="h-6 w-6" />
                    </button>
                    <div className="flex gap-2.5">
                        {['All', 'Operational', 'Security', 'Field_Data'].map((tab) => (
                            <button key={tab} className={cn(
                                "px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all relative",
                                tab === 'All' ? "bg-resonate-orange text-white shadow-xl shadow-resonate-orange/20" : "text-slate-500 hover:text-white hover:bg-white/5"
                            )}>
                                {tab}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Historical Audit Table */}
                <motion.div variants={itemVariants} className="bg-[#1e293b]/40 border border-white/20 rounded-[3.5rem] overflow-hidden backdrop-blur-3xl shadow-[0_50px_100px_-30px_rgba(0,0,0,0.8)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white/[0.05] border-b border-white/10">
                                <tr>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Temporal_Node</th>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Operational_Action</th>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Actor</th>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Cohort</th>
                                    <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.05]">
                                {historicalLogs.map((log) => (
                                    <tr key={log.id} className="group hover:bg-white/[0.02] transition-colors cursor-pointer">
                                        <td className="px-10 py-8">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-white group-hover:text-resonate-orange transition-colors">{log.time}</span>
                                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1 font-mono">{log.id}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <span className="text-sm font-bold text-slate-300 uppercase tracking-tight">{log.action.replace(/_/g, ' ')}</span>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-3">
                                                {log.user === 'System_Auto' ? (
                                                    <Sparkles className="h-4 w-4 text-resonate-accent" />
                                                ) : (
                                                    <User className="h-4 w-4 text-slate-500" />
                                                )}
                                                <span className="text-sm font-bold text-slate-300">{log.user}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] font-mono bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                                                {log.cohort}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8">
                                            <span className={cn(
                                                "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm",
                                                log.status === 'Verified' || log.status === 'Stable' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                    "bg-resonate-orange/10 text-resonate-orange border-resonate-orange/20"
                                            )}>
                                                {log.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-10 bg-white/[0.02] border-t border-white/10 flex items-center justify-between">
                        <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.3em]">End of Transmission</p>
                        <div className="flex gap-3">
                            <button className="px-8 py-3 bg-white/5 rounded-xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white hover:bg-white/10 transition-all border border-white/5">
                                Load Previous Cycles
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Insight Panel */}
                <motion.div variants={itemVariants} className="bg-gradient-to-r from-[#1e293b]/60 to-[#0a0f1e]/60 border border-white/20 p-12 rounded-[4rem] backdrop-blur-3xl shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-resonate-orange/10 rounded-full blur-[100px] pointer-events-none" />
                    <div className="flex items-center gap-6">
                        <div className="p-6 bg-resonate-orange/20 rounded-[2rem] border border-resonate-orange/20">
                            <BadgeCheck className="h-10 w-10 text-resonate-orange" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Integrity Verified</h3>
                            <p className="text-slate-400 text-lg font-medium mt-2">
                                All 1,240 historical logs have been audited and verified against Hub Protocol V5.
                            </p>
                        </div>
                        <button className="ml-auto px-10 py-5 bg-white/10 rounded-[1.8rem] text-[11px] font-black text-white uppercase tracking-widest hover:bg-white/20 transition-all backdrop-blur-xl border border-white/10">
                            Download_Report
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </ManagementLayout>
    );
}
