"use client";

import { motion } from "framer-motion";
import {
    Users,
    Activity,
    Target,
    MapPin,
    TrendingUp,
    Zap,
    ShieldCheck,
    ArrowUpRight,
    Sparkles,
    Layers,
    Clock,
    ChevronRight,
    Filter
} from "lucide-react";
import ManagementLayout from "@/components/Layout";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import ImpactMap from "@/components/ImpactMap";
import StoryCarousel from "@/components/StoryCarousel";
import { cn } from "@/lib/utils";
import { useState } from "react";
import Link from "next/link";

const chartData = [
    { name: 'Mon', score: 8.2 },
    { name: 'Tue', score: 8.5 },
    { name: 'Wed', score: 7.9 },
    { name: 'Thu', score: 8.8 },
    { name: 'Fri', score: 9.1 },
    { name: 'Sat', score: 8.4 },
    { name: 'Sun', score: 8.6 },
];

const feed = [
    { id: 1, user: 'Divine K.', action: 'Survey Submitted', time: 'Just now', cohort: 'SFL-25', status: 'Valid' },
    { id: 2, user: 'Amina M.', action: 'Follow-up Complete', time: '12m ago', cohort: 'PD-04', status: 'Audit' },
    { id: 3, user: 'Grace R.', action: 'New Enrollment', time: '24m ago', cohort: 'SFL-09', status: 'Queued' },
];

export default function BentoDashboard() {
    const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePos({ x, y });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    } as const;

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 200 } }
    } as const;

    return (
        <ManagementLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                onMouseMove={handleMouseMove}
                className="grid grid-cols-1 lg:grid-cols-12 auto-rows-[minmax(180px,auto)] gap-10 pb-12"
            >
                {/* Row 1: Hero - Vibrant Edition */}
                <motion.div
                    variants={itemVariants}
                    style={{
                        rotateX: (mousePos.y - 0.5) * -10,
                        rotateY: (mousePos.x - 0.5) * 10,
                        transformStyle: "preserve-3d",
                        perspective: 1000
                    }}
                    whileHover={{ y: -8 }}
                    className="lg:col-span-8 bg-gradient-to-br from-[#1e293b] to-[#0a0f1e] p-12 md:p-16 rounded-[4rem] border border-white/20 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.8)] overflow-hidden relative group"
                >
                    {/* Dynamic Spotlight */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                            background: `radial-gradient(800px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(251, 113, 59, 0.15), transparent)`
                        }}
                    />
                    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-resonate-orange/20 rounded-full blur-[140px] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />

                    <div className="relative z-10" style={{ transform: "translateZ(60px)" }}>
                        <div className="flex items-center gap-3 mb-10">
                            <div className="px-5 py-2 bg-white/10 border border-white/20 rounded-full backdrop-blur-3xl shadow-xl">
                                <span className="text-[11px] font-black text-resonate-orange uppercase tracking-[0.4em]">Integrated Intelligence</span>
                            </div>
                            <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_20px_#10b981] animate-pulse" />
                        </div>

                        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.8] text-balance mb-8">
                            Leadership <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-resonate-orange via-resonate-accent to-yellow-400">Mastered.</span>
                        </h1>

                        <p className="text-slate-200 text-xl font-bold max-w-lg mb-12 leading-relaxed opacity-90 drop-shadow-lg">
                            Real-time Monitoring & Evaluation across 14 hubs. Driving impact through high-fidelity field data.
                        </p>

                        <div className="flex flex-wrap gap-5">
                            <button className="px-10 py-5 bg-resonate-orange text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-[1.8rem] shadow-[0_20px_50px_-10px_rgba(251,113,59,0.5)] hover:scale-105 active:scale-95 transition-all">
                                Initialize Mission
                            </button>
                            <Link href="/m-e/follow-ups">
                                <button className="px-10 py-5 bg-white/10 text-white border border-white/20 font-black text-[11px] uppercase tracking-[0.2em] rounded-[1.8rem] hover:bg-white/20 transition-all backdrop-blur-xl">
                                    System Logs
                                </button>
                            </Link>
                        </div>
                    </div>
                </motion.div>

                {/* Leadership Velocity Card */}
                <motion.div
                    variants={itemVariants}
                    style={{
                        rotateX: (mousePos.y - 0.5) * -5,
                        rotateY: (mousePos.x - 0.5) * 5,
                        transformStyle: "preserve-3d"
                    }}
                    whileHover={{ y: -8 }}
                    className="lg:col-span-4 bg-[#1e293b]/60 p-12 rounded-[3.5rem] border border-white/20 shadow-[0_45px_100px_-25px_rgba(0,0,0,0.7)] backdrop-blur-3xl overflow-hidden relative group"
                >
                    <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10 h-full flex flex-col justify-between" style={{ transform: "translateZ(40px)" }}>
                        <div>
                            <div className="p-4 bg-resonate-orange/20 text-resonate-orange rounded-[1.8rem] w-fit mb-8 shadow-lg shadow-resonate-orange/10 border border-resonate-orange/20">
                                <Zap className="h-7 w-7 fill-current" />
                            </div>
                            <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3">Leadership Velocity</p>
                            <p className="text-6xl font-black text-white tracking-tighter drop-shadow-2xl">+14.2%</p>
                            <div className="flex items-center gap-2 mt-4 text-[11px] font-black text-emerald-400 bg-emerald-400/10 px-4 py-1.5 rounded-xl w-fit border border-emerald-400/20">
                                <TrendingUp className="h-4 w-4" />
                                OPTIMAL GROWTH
                            </div>
                        </div>

                        <div className="mt-8 space-y-5">
                            {[
                                { label: 'Psychosocial', val: 74, color: 'bg-resonate-orange shadow-[0_0_15px_rgba(251,113,59,0.5)]' },
                                { label: 'Economic', val: 92, color: 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' }
                            ].map(metric => (
                                <div key={metric.label}>
                                    <div className="flex justify-between text-[11px] font-black text-slate-400 uppercase tracking-tighter mb-2.5">
                                        <span>{metric.label}</span>
                                        <span className="text-white">{metric.val}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${metric.val}%` }}
                                            transition={{ duration: 1.5, delay: 1 }}
                                            className={cn("h-full rounded-full transition-all duration-700", metric.color)}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Row 2: Analytics & Impact Map */}
                <motion.div
                    variants={itemVariants}
                    className="lg:col-span-4 flex flex-col gap-10"
                >
                    <div className="bg-[#1e293b]/60 p-10 rounded-[3rem] border border-white/20 flex items-center justify-between group hover:border-resonate-orange/50 transition-all shadow-2xl backdrop-blur-3xl">
                        <div>
                            <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2 font-mono">Global_Reach</p>
                            <p className="text-4xl font-black text-white tracking-tighter shadow-blue-500/10 drop-shadow-lg">12.4k</p>
                            <span className="text-[9px] font-black text-blue-400 mt-2 block uppercase">Powering Leadership</span>
                        </div>
                        <div className="p-5 bg-blue-500/20 text-blue-400 rounded-[2rem] border border-blue-500/30 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/10">
                            <Users className="h-7 w-7" />
                        </div>
                    </div>

                    <div className="flex-1 bg-[#1e293b]/30 rounded-[3rem] border border-white/10 p-2 overflow-hidden shadow-2xl backdrop-blur-xl">
                        <ImpactMap />
                    </div>
                </motion.div>

                {/* Leadership Trends */}
                <motion.div
                    variants={itemVariants}
                    className="lg:col-span-8 bg-[#1e293b]/50 p-12 rounded-[4rem] border border-white/20 backdrop-blur-3xl shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-resonate-orange/5 rounded-full blur-[100px] pointer-events-none" />

                    <div className="flex items-center justify-between mb-16">
                        <div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Impact Trajectory</h3>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-2">Regional Pre-Post Survey Delta</p>
                        </div>
                        <div className="p-5 bg-white/5 border border-white/10 rounded-2xl cursor-pointer hover:bg-white/10 transition-all group/btn">
                            <TrendingUp className="h-6 w-6 text-resonate-orange group-hover/btn:scale-110 transition-transform" />
                        </div>
                    </div>

                    <div className="h-[320px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#fb713b" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#fb713b" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff08" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 900 }}
                                    dy={20}
                                />
                                <YAxis hide domain={[0, 10]} />
                                <Tooltip
                                    contentStyle={{ background: '#0a0f1e', border: '1px solid #ffffff20', borderRadius: '32px', padding: '20px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
                                    labelStyle={{ color: '#94a3b8', fontSize: '11px', textTransform: 'uppercase', fontWeight: 900, marginBottom: '8px' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="score"
                                    stroke="#fb713b"
                                    strokeWidth={5}
                                    fill="url(#glow)"
                                    animationDuration={3000}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Row 3: Story & Live Feed */}
                <motion.div
                    variants={itemVariants}
                    className="lg:col-span-7 h-[460px] bg-[#1e293b]/40 rounded-[4rem] border border-white/10 backdrop-blur-3xl overflow-hidden shadow-2xl"
                >
                    <StoryCarousel />
                </motion.div>

                <motion.div
                    variants={itemVariants}
                    className="lg:col-span-5 bg-[#1e293b]/60 p-12 rounded-[3.5rem] border border-white/20 shadow-2xl backdrop-blur-3xl h-[460px] flex flex-col"
                >
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-sm font-black text-white uppercase tracking-[0.3em] flex items-center gap-3">
                            <div className="w-2.5 h-2.5 bg-resonate-orange rounded-full animate-ping" />
                            Live Operations
                        </h3>
                        <div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-2xl border border-white/10 hover:bg-resonate-orange/20 hover:border-resonate-orange/40 hover:text-resonate-orange transition-all cursor-pointer">
                            <Filter className="h-4 w-4" />
                        </div>
                    </div>

                    <div className="space-y-5 flex-1 overflow-y-auto pr-2 scrollbar-hide">
                        {feed.map((item) => (
                            <div key={item.id} className="p-6 bg-white/[0.03] border border-white/10 rounded-[2rem] hover:bg-white/[0.06] transition-all group/item cursor-pointer shadow-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-black text-white group-hover/item:text-resonate-orange transition-colors tracking-tight">{item.user}</span>
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">{item.time}</span>
                                </div>
                                <p className="text-sm text-slate-400 font-bold mb-4">{item.action}</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black text-slate-400 bg-white/10 px-3 py-1 rounded-xl border border-white/10">{item.cohort}</span>
                                        <span className={cn(
                                            "text-[10px] font-black px-3 py-1 rounded-xl border shadow-sm",
                                            item.status === 'Valid' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                                item.status === 'Audit' ? "bg-resonate-orange/10 text-resonate-orange border-resonate-orange/20" :
                                                    "bg-slate-500/10 text-slate-500 border-white/10"
                                        )}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-slate-700 group-hover/item:text-resonate-orange group-hover/item:translate-x-1 transition-all" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link href="/m-e/follow-ups">
                        <button className="w-full mt-10 py-5 text-[11px] font-black text-slate-400 hover:text-white bg-white/5 border border-white/10 rounded-[2rem] uppercase tracking-[0.3em] transition-all hover:bg-resonate-orange/10 hover:border-resonate-orange/30">
                            Access Control Center
                        </button>
                    </Link>
                </motion.div>
            </motion.div>
        </ManagementLayout>
    );
}
