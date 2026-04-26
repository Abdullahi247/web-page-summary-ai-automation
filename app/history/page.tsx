'use client';

import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { Sparkles, Copy, Share2, Hexagon, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <Header />
      
      <main className="pt-24 pb-32 px-5 max-w-2xl mx-auto space-y-6 relative z-10">
        {/* Scraped Source Preview */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="font-display text-[11px] text-white/40 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#00D1FF]" />
              Scraped Source
            </span>
            <span className="font-display text-[10px] text-primary tracking-widest font-bold">VERIFIED_DATA</span>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel rounded-2xl p-4 flex gap-4 items-center border-white/5"
          >
            <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 relative">
              <Image 
                src="https://picsum.photos/seed/quantum/100/100"
                alt="Quantum"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-0.5">
              <h3 className="font-display text-sm font-bold text-white leading-none">Quantum Computing Market Trends 2024</h3>
              <p className="font-sans text-[11px] text-white/40 line-clamp-1">https://tech-analytics-global.io/reports/quantum-24</p>
            </div>
          </motion.div>
        </section>

        {/* Laser Link Decoration */}
        <div className="flex justify-center py-2">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        {/* AI Generated Insight Card */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <Sparkles size={16} className="text-primary" />
            <span className="font-display text-[11px] text-white/60 uppercase tracking-widest font-medium">AI Generated Insight</span>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-panel rounded-3xl p-8 relative overflow-hidden border-white/10 shadow-2xl"
          >
            {/* Ambient background glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
            
            <div className="relative z-10 space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-primary leading-tight tracking-tight">
                  Projected Infrastructure Scalability in Q3
                </h2>
                <p className="text-white/80 leading-relaxed text-[15px]">
                  Based on the analyzed data patterns, your current architectural framework demonstrates a 
                  <span className="text-primary font-bold"> 94.2% compatibility </span> 
                  with impending liquid-cooling hardware standards. We recommend immediate allocation of resources to edge-node clusters in the Northern region.
                </p>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-2 gap-4">
                <InsightMetric label="CONFIDENCE SCORE" value="0.992" />
                <InsightMetric label="LATENCY IMPACT" value="-12ms" />
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center gap-3">
                <Hexagon size={18} className="text-secondary opacity-60" />
                <span className="text-xs text-white/40 italic font-medium">
                  Architectural optimization protocols have been automatically drafted.
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Actions */}
        <section className="grid grid-cols-2 gap-4 pt-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 h-14 rounded-2xl glass-panel font-display text-[11px] font-bold text-white uppercase tracking-widest border-white/5 active:bg-white/10"
          >
            <Copy size={16} />
            <span>Copy to Clipboard</span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 h-14 rounded-2xl bg-gradient-to-r from-primary to-accent font-display text-[11px] font-bold text-white uppercase tracking-widest shadow-[0_0_20px_rgba(0,209,255,0.3)]"
          >
            <Share2 size={16} />
            <span>Export</span>
          </motion.button>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

function InsightMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
      <span className="font-display text-[9px] text-white/40 uppercase tracking-widest block">{label}</span>
      <span className="font-display text-xl font-bold text-white tracking-tight">{value}</span>
    </div>
  );
}
