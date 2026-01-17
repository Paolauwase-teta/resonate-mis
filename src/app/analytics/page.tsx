"use client";

import { motion } from "framer-motion";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    LineChart,
    Line
} from 'recharts';
import {
    TrendingUp,
    Users,
    Target,
    Zap,
    Calendar,
    ChevronDown,
    Download,
    Share2,
    Sparkles
} from "lucide-react";
import ManagementLayout from "@/components/Layout";
import { cn } from "@/lib/utils";

const data = [
    { name: 'Self-Confidence', score: 8.4 },
    { name: 'Goal Setting', score: 7.2 },
    { name: 'Public Speaking', score: 9.1 },
    { name: 'Community Participation', score: 6.8 },
    { name: 'Professional Growth', score: 8.5 },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
} as const;

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 200 } }
} as const;

export default function ImpactAnalytics() {
    return (
        <ManagementLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-12 pb-20"
            >
                {/* Analytics Header */}
                <motion.div variants={itemVariants} className="flex flex-col xl:flex-row xl:items-end justify-between gap-10">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="h-4 w-4 text-resonate-orange animate-pulse" />
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Impact Intelligence</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none mb-6">M&E Insights</h1>
                        <p className="text-slate-400 text-xl font-medium leading-relaxed">
                            High-fidelity data aggregation from 842 participant surveys. Performance tracking across primary leadership verticals.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all flex items-center gap-3 backdrop-blur-xl">
                            <Download className="h-5 w-5" />
                            Intelligence_Export
                        </button>
                        <button className="px-8 py-5 bg-resonate-orange text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-resonate-orange/20 hover:scale-105 transition-all flex items-center gap-3">
                            <Share2 className="h-5 w-5" />
                            Share_Report
                        </button>
                    </div>
                </motion.div>

                {/* Analytics Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">

                    {/* Main Growth Chart */}
                    <motion.div variants={itemVariants} className="lg:col-span-8 bg-[#1e293b]/50 p-12 rounded-[4rem] border border-white/20 backdrop-blur-3xl shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-resonate-orange/5 rounded-full blur-[100px] pointer-events-none" />
                        <div className="flex items-center justify-between mb-12">
                            <div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tighter">Outcome Transformation</h3>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-2">Pre vs Post score weighted averages</p>
                            </div>
                            <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10">
                                <button className="px-6 py-2.5 bg-resonate-orange text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-resonate-orange/20">Metric</button>
                                <button className="px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-all">Regional</button>
                            </div>
                        </div>

                        <div className="h-[420px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data} layout="vertical" margin={{ left: 40, right: 30 }}>
                                    <XAxis type="number" hide domain={[0, 10]} />
                                    <YAxis
                                        dataKey="name"
                                        type="category"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 900 }}
                                        width={150}
                                    />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                                        contentStyle={{
                                            background: '#0a0f1e',
                                            border: '1px solid #ffffff20',
                                            borderRadius: '32px',
                                            padding: '25px',
                                            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                                        }}
                                        itemStyle={{ color: '#fb713b', fontWeight: 900 }}
                                    />
                                    <Bar dataKey="score" radius={[0, 20, 20, 0]} barSize={36}>
                                        {data.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={index % 2 === 0 ? '#fb713b' : '#fcd34d'}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Secondary Insights Column */}
                    <div className="lg:col-span-4 flex flex-col gap-10">
                        <motion.div variants={itemVariants} className="bg-emerald-500/20 border border-emerald-500/30 p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[40px] group-hover:scale-110 transition-transform" />
                            <Target className="h-10 w-10 text-emerald-400 mb-8" />
                            <h4 className="text-[11px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-3 leading-none">Goal Achievement</h4>
                            <p className="text-6xl font-black tracking-tighter drop-shadow-xl">94.2%</p>
                            <p className="text-sm text-emerald-400/80 font-bold mt-6 leading-relaxed">
                                Leaders successfully reaching their 6-month growth benchmarks.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="bg-[#1e293b]/60 border border-white/20 p-12 rounded-[3.5rem] backdrop-blur-3xl shadow-2xl group hover:border-resonate-orange/50 transition-all">
                            <div className="flex items-center justify-between mb-10">
                                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Enrollment Velocity</p>
                                <div className="p-4 bg-resonate-orange/20 text-resonate-orange rounded-2xl border border-resonate-orange/20">
                                    <TrendingUp className="h-6 w-6" />
                                </div>
                            </div>
                            <div className="flex items-end justify-between">
                                <div>
                                    <p className="text-5xl font-black text-white tracking-tighter shadow-orange-500/10">+28%</p>
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-3">MoM Growth</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[11px] font-black text-emerald-400 uppercase bg-emerald-400/10 px-4 py-1.5 rounded-xl border border-emerald-400/20">Optimal</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Detailed Metrics List */}
                <motion.div variants={itemVariants} className="bg-[#1e293b]/40 border border-white/20 rounded-[4rem] p-12 backdrop-blur-3xl overflow-hidden relative shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-resonate-orange/5 rounded-full blur-[100px]" />
                    <div className="flex items-center justify-between mb-16">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Regional Performance</h3>
                        <div className="flex gap-4">
                            <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3 cursor-pointer hover:bg-white/10 hover:text-white transition-all">
                                <Calendar className="h-4 w-4" />
                                Annual_Review
                                <ChevronDown className="h-3 w-3" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                        {[
                            { label: 'Kigali Hub', val: '+4.2', sub: 'High Confidence Delta', color: 'text-resonate-orange' },
                            { label: 'Kampala Hub', val: '+3.8', sub: 'Stable Trajectory', color: 'text-slate-200' },
                            { label: 'Nairobi Hub', val: '+2.9', sub: 'Hub Growth Active', color: 'text-slate-200' },
                        ].map(stat => (
                            <div key={stat.label} className="group cursor-pointer">
                                <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mb-6 group-hover:text-resonate-orange transition-colors">{stat.label}</p>
                                <p className={cn("text-7xl font-black tracking-tighter mb-4", stat.color)}>{stat.val}</p>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{stat.sub}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </motion.div>
        </ManagementLayout>
    );
}
