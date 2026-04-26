'use client';

import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { BrainCircuit, Check, Terminal, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AnalysisProgressPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <Header />
      
      <main className="min-h-screen pt-24 pb-28 px-6 flex flex-col items-center relative z-10 max-w-md mx-auto">
        {/* Processing Visualization */}
        <section className="w-full flex flex-col items-center">
          
          {/* Circular Progress Container */}
          <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
            {/* SVG Ring */}
            <svg className="absolute w-full h-full transform -rotate-90">
              <circle 
                cx="128" cy="128" r="110" 
                stroke="currentColor" 
                strokeWidth="4" 
                fill="transparent" 
                className="text-white/5"
              />
              <motion.circle 
                cx="128" cy="128" r="110" 
                stroke="currentColor" 
                strokeWidth="6" 
                fill="transparent" 
                strokeDasharray="690"
                initial={{ strokeDashoffset: 690 }}
                animate={{ strokeDashoffset: 180 }}
                className="text-primary drop-shadow-[0_0_8px_rgba(0,209,255,0.4)]"
                strokeLinecap="round"
              />
            </svg>

            {/* Inner Processing Core */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-48 h-48 rounded-full glass-panel flex flex-col items-center justify-center shadow-[inset_0_0_30px_rgba(0,209,255,0.1)] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-primary/5 animate-pulse" />
              <BrainCircuit className="text-primary animate-pulse" size={48} />
              <div className="mt-4 text-center z-10">
                <span className="font-display text-4xl font-black text-primary tracking-tight">74%</span>
                <div className="font-display text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold">Operational</div>
              </div>
            </motion.div>

            {/* Floating Data Particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-primary/40 blur-[1px]"
                animate={{
                  y: [0, -40, 0],
                  x: [0, (i % 2 === 0 ? 30 : -30), 0],
                  opacity: [0.2, 0.8, 0.2]
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  top: `${20 + (i * 15)}%`,
                  left: `${20 + (i * 10)}%`
                }}
              />
            ))}
          </div>

          {/* Task Status Header */}
          <div className="text-center mb-8">
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-display text-2xl font-black text-white tracking-widest uppercase mb-2"
            >
              ARCHITECT_CORE_V2.0
            </motion.h1>
            <p className="font-sans text-sm text-white/40 tracking-wide">Processing multidimensional data streams...</p>
          </div>

          {/* Timeline Card */}
          <div className="w-full glass-panel rounded-3xl p-6 space-y-6 border-white/5">
            <TimelineStep 
              title="Fetching URL..." 
              desc="Connected to remote resource successfully." 
              time="1.2s" 
              status="completed" 
            />
            <TimelineStep 
              title="Scraping Text..." 
              desc="Extracted 12,400 tokens from DOM structure." 
              time="4.8s" 
              status="completed" 
            />
            <TimelineStep 
              title="AI Generating Content..." 
              status="active" 
            />
            <TimelineStep 
              title="Finalizing Assets" 
              status="pending" 
            />
          </div>

          {/* System Metrics */}
          <div className="grid grid-cols-2 gap-4 w-full mt-8">
            <MetricBox label="Latency" value="42ms" color="text-primary" />
            <MetricBox label="Entropy" value="0.94" color="text-secondary" />
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

function TimelineStep({ title, desc, time, status }: { title: string; desc?: string; time?: string; status: 'completed' | 'active' | 'pending' }) {
  return (
    <div className={`flex items-start gap-4 transition-opacity duration-500 ${status === 'pending' ? 'opacity-30' : 'opacity-100'}`}>
      <div className="flex flex-col items-center">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
          status === 'completed' ? 'bg-primary/20 border-primary/40' : 
          status === 'active' ? 'glass-panel border-primary' : 'bg-white/10 border-white/10'
        }`}>
          {status === 'completed' ? <Check size={14} className="text-primary" /> : 
           status === 'active' ? <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#00D1FF] animate-pulse" /> : null}
        </div>
        {title !== "Finalizing Assets" && (
           <div className={`w-[1px] h-10 ${status === 'completed' ? 'bg-primary/30' : 'bg-white/10'}`} />
        )}
      </div>
      <div className="flex-1 pt-0.5">
        <div className="flex justify-between items-center mb-1">
          <span className={`font-display text-sm font-bold tracking-tight ${status === 'pending' ? 'text-white' : status === 'active' ? 'text-white' : 'text-primary'}`}>
            {title}
          </span>
          {time && <span className="text-[10px] text-white/40 font-mono tracking-widest">{time}</span>}
          {status === 'active' && <span className="text-[10px] text-primary font-bold tracking-widest uppercase">ACTIVE</span>}
        </div>
        {desc && <p className="text-[11px] text-white/40 leading-tight">{desc}</p>}
        {status === 'active' && (
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden mt-3 relative">
            <motion.div 
              initial={{ width: "10%" }}
              animate={{ width: "60%" }}
              transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
              className="h-full bg-gradient-to-r from-primary to-secondary relative"
            >
              <div className="absolute inset-0 bg-white/20 animate-shimmer" />
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

function MetricBox({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="glass-panel p-4 rounded-2xl flex flex-col gap-1 border-white/5">
      <span className="font-display text-[10px] text-white/30 uppercase tracking-[0.2em]">{label}</span>
      <span className={`font-display text-2xl font-black tracking-tight ${color}`}>{value}</span>
    </div>
  );
}
