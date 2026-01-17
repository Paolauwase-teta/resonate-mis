"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  ClipboardCheck,
  PieChart,
  Settings,
  BookOpen,
  History,
  HardDrive,
  UserPlus,
  Compass,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";


const navigation = [
  { name: "Global Overview", href: "/dashboard", icon: HardDrive },
  { name: "Participant Hub", href: "/participants", icon: Users },
  { name: "Program Cohorts", href: "/workshops", icon: BookOpen },
];

const management = [
  { name: "M&E Survey Entry", href: "/m-e/entry", icon: ClipboardCheck },
  { name: "Historical Logs", href: "/m-e/follow-ups", icon: History },
  { name: "Impact Analytics", href: "/analytics", icon: PieChart },
];

export default function Sidebar({ className, onClose }: { className?: string, onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <div className={cn("flex flex-col h-full bg-[#0a0f1e]/90 backdrop-blur-[80px] border-r border-white/10 p-8 select-none shadow-[25px_0_80px_-20px_rgba(0,0,0,0.8)]", className)}>
      {/* Brand Section - High Visibility */}
      <div className="flex items-center mb-16 px-1">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative cursor-pointer p-5 bg-[#1e293b]/80 rounded-[2.8rem] border border-white/20 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] group overflow-hidden"
        >
          <div className="absolute inset-0 bg-resonate-orange/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.8rem]" />
          <img
            src="/logo.png"
            alt="Resonate Logo"
            className="h-10 w-auto object-contain brightness-0 invert"
          />
        </motion.div>
      </div>


      <nav className="flex-1 space-y-10">
        <section>
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-4 pl-3">Main Operations</p>
          <ul className="space-y-1.5">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center gap-3 rounded-2xl p-3.5 text-sm font-bold transition-all duration-500 relative overflow-hidden",
                      isActive
                        ? "text-white bg-white/5 border border-white/10 shadow-2xl"
                        : "text-slate-500 hover:text-white hover:bg-white/[0.02]"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeGlow"
                        className="absolute inset-0 bg-gradient-to-r from-resonate-orange/10 to-transparent pointer-events-none"
                      />
                    )}
                    <item.icon className={cn("h-5 w-5 transition-all duration-500", isActive ? "text-resonate-orange scale-110" : "group-hover:text-resonate-orange group-hover:translate-x-1")} />
                    <span className="relative z-10">{item.name}</span>
                    {isActive && <motion.div layoutId="sideDot" className="w-1.5 h-1.5 bg-resonate-orange rounded-full ml-auto" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-4 pl-3">Data & Impact</p>
          <ul className="space-y-1.5">
            {management.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center gap-4 rounded-[1.8rem] p-4 text-[13px] font-black transition-all duration-500 relative overflow-hidden",
                      isActive
                        ? "text-white bg-white/10 border border-white/20 shadow-2xl"
                        : "text-slate-500 hover:text-white hover:bg-white/[0.03]"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeGlow"
                        className="absolute inset-0 bg-gradient-to-r from-resonate-orange/20 to-transparent pointer-events-none"
                      />
                    )}
                    <item.icon className={cn("h-5 w-5 transition-all duration-500", isActive ? "text-resonate-orange scale-110" : "group-hover:text-resonate-orange group-hover:translate-x-1")} />
                    <span className="relative z-10 uppercase tracking-widest">{item.name}</span>
                    {isActive && <motion.div layoutId="sideDot" className="w-1.5 h-1.5 bg-resonate-orange rounded-full ml-auto shadow-[0_0_10px_#fb713b]" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </nav>

      {/* Footer Branding/User */}
      <div className="mt-auto pt-8 border-t border-white/5">
        <button className="w-full group mb-6 p-4 rounded-2xl bg-resonate-orange/5 border border-resonate-orange/20 text-[10px] font-black text-resonate-orange uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-resonate-orange hover:text-white transition-all duration-500 active:scale-95">
          <UserPlus className="h-4 w-4" />
          Rapid Enrollment
        </button>

        <div className="flex items-center gap-3 p-3 bg-white/[0.03] border border-white/5 rounded-3xl backdrop-blur-md">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center text-xs font-black text-white">AM</div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full shadow-lg shadow-emerald-500/50" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-black text-white truncate">Angelique M.</p>
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter mt-0.5">Manager Control</p>
          </div>
          <button className="p-2.5 rounded-xl text-slate-500 hover:bg-white/5 transition-all group">
            <Compass className="h-4 w-4 group-hover:rotate-45 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
