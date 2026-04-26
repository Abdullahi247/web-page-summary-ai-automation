'use client';

import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { CheckCircle2, Clock, MoreVertical, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function DashboardPage() {
  return (
    <div className="min-h-screen relative overflow-x-hidden bg-background">
      <Header />
      
      <main className="pt-24 pb-32 px-6 max-w-lg mx-auto relative z-10">
        {/* Greeting Section */}
        <section className="mb-8">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display text-4xl font-bold text-white leading-tight"
          >
            System Ready,
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl text-white/50 font-display"
          >
            Architect-01
          </motion.p>
        </section>

        {/* Primary Action */}
        <section className="mb-10">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full h-16 bg-gradient-to-r from-primary/80 to-secondary/80 rounded-xl flex items-center justify-between px-6 shadow-[0_0_20px_rgba(0,209,255,0.2)] border border-white/10 group"
          >
            <span className="font-display text-sm font-bold text-white uppercase tracking-widest">New Automation</span>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <span className="text-white text-xl font-bold">+</span>
            </div>
          </motion.button>
        </section>

        {/* Summary Bento Grid */}
        <section className="grid grid-cols-2 gap-4 mb-8">
          <StatCard 
            icon={<CheckCircle2 className="text-primary" size={16} />}
            label="Tasks Completed"
            value="1,284"
            delay={0.2}
          />
          <StatCard 
            icon={<Clock className="text-secondary" size={16} />}
            label="Time Saved"
            value="42.5"
            unit="HRS"
            delay={0.3}
          />
        </section>

        {/* Active Automation Node */}
        <section className="mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-1 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/5"
          >
            <div className="bg-[#0e0e0f]/80 backdrop-blur-xl p-5 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <BrainCircuit className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white uppercase">Lead Processor</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00D1FF]" />
                      <span className="text-[10px] font-display text-white/40 uppercase tracking-wider">Active Now</span>
                    </div>
                  </div>
                </div>
                <MoreVertical className="text-white/20" size={20} />
              </div>

              <div className="space-y-4 relative">
                {/* Laser-link connector */}
                <div className="absolute left-5 top-5 bottom-5 w-[1px] bg-gradient-to-b from-primary/40 to-transparent" />
                
                <StepNode 
                  label="Incoming Stream"
                  value="API Gateway #902"
                />
                <StepNode 
                  label="Vectorization"
                  value="Embedding Layer Alpha"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* System Visualization Card */}
        <section className="mb-8 opacity-80">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="glass-panel rounded-2xl overflow-hidden relative h-40"
          >
            <Image 
              src="https://picsum.photos/seed/tech/800/400"
              alt="System Health"
              fill
              className="object-cover opacity-40 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            <div className="absolute bottom-4 left-5">
              <p className="font-display text-[11px] text-white/40 uppercase tracking-widest mb-1">System Load</p>
              <p className="font-display text-2xl font-bold text-white">0.08ms Latency</p>
            </div>
          </motion.div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

function StatCard({ icon, label, value, unit, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="p-5 rounded-2xl glass-panel flex flex-col justify-between h-32 border-white/5"
    >
      <div className="flex items-center gap-2">
        {icon}
        <span className="font-display text-[10px] text-white/40 uppercase tracking-widest">{label}</span>
      </div>
      <p className="font-display text-3xl font-bold text-white tracking-tight">
        {value}
        {unit && <span className="text-xs ml-1 text-white/40 font-normal">{unit}</span>}
      </p>
    </motion.div>
  );
}

function StepNode({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 pl-10 relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-primary bg-background z-10" />
      <div className="flex-1 p-3 rounded-xl bg-white/5 border border-white/5">
        <p className="text-[10px] font-display text-white/30 uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-sm text-white/80 font-medium">{value}</p>
      </div>
    </div>
  );
}
