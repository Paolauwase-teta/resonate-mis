"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const stories = [
    {
        text: "Before Resonate, I didn't know I could lead my community. Now, I run local cooperatives and mentor 12 girls.",
        author: "Claudine M.",
        program: "Gira Ubushobozi 2025",
        region: "Kigali, Rwanda"
    },
    {
        text: "The Storytelling for Leadership program gave me the voice to ask for a promotion. I am now the head teacher.",
        author: "Amina J.",
        program: "SFL 2024",
        region: "Mombasa, Kenya"
    },
    {
        text: "I realized that leadership is about solving problems together. We started a clean water initiative in our village.",
        author: "Grace O.",
        program: "Professional Development",
        region: "Kampala, Uganda"
    }
];

export default function StoryCarousel() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % stories.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    const next = () => setIndex((prev) => (prev + 1) % stories.length);
    const prev = () => setIndex((prev) => (prev - 1 + stories.length) % stories.length);

    return (
        <div className="relative bg-[#1e293b]/50 rounded-[4rem] p-12 md:p-16 border border-white/20 h-full flex flex-col justify-between overflow-hidden group shadow-2xl backdrop-blur-3xl">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-resonate-orange/5 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[80px] -ml-20 -mb-20" />

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-10">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-2xl">
                        <Quote className="h-7 w-7 text-resonate-orange/60" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-resonate-accent animate-pulse" />
                        <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Leadership Stories</span>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <motion.p
                        key={index}
                        initial={{ y: 20, opacity: 0, filter: "blur(10px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        exit={{ y: -20, opacity: 0, filter: "blur(10px)" }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                        className="text-3xl md:text-4xl font-black text-white leading-[1.1] tracking-tighter text-balance"
                    >
                        “{stories[index].text}”
                    </motion.p>
                </AnimatePresence>
            </div>

            <div className="mt-16 flex items-center justify-between relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 20, opacity: 0 }}
                        className="flex items-center gap-5"
                    >
                        <div className="w-16 h-16 bg-[#0a0f1e] border border-white/10 rounded-[1.5rem] flex items-center justify-center text-xl font-black text-resonate-orange shadow-inner">
                            {stories[index].author.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                            <p className="text-lg font-black text-white">{stories[index].author}</p>
                            <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] mt-1">{stories[index].program} <span className="mx-2 opacity-30 text-white">•</span> {stories[index].region}</p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <div className="flex gap-4">
                    <button
                        onClick={prev}
                        className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-slate-400 hover:text-white transition-all active:scale-90 group/btn shadow-xl"
                    >
                        <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <button
                        onClick={next}
                        className="p-4 bg-resonate-orange text-white border border-resonate-orange/30 rounded-2xl shadow-xl shadow-resonate-orange/20 hover:scale-105 active:scale-90 group/btn transition-all"
                    >
                        <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
                {stories.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        className={cn(
                            "w-1.5 h-1.5 rounded-full transition-all duration-500",
                            index === i ? "w-8 bg-resonate-orange" : "bg-white/10 hover:bg-white/30"
                        )}
                    />
                ))}
            </div>
        </div>
    );
}
