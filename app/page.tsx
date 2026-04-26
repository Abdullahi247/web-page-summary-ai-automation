'use client';

import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { Link2, Bolt, Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <div className="min-h-screen relative overflow-x-hidden bg-background">
      <Header />
      
      {/* Background Light Leaks */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 pt-32 pb-40 px-6 flex flex-col items-center max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-white/5 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-display text-[11px] text-primary uppercase tracking-[0.2em] font-medium">Engine Online</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
            Architect Your Workflow
          </h2>
          <p className="text-white/60 text-lg max-w-lg mx-auto">
            Paste any URL below to begin automated decomposition and architectural mapping.
          </p>
        </motion.div>

        {/* URL Entry Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-3xl glass-panel p-8 rounded-3xl shadow-2xl relative group"
        >
          <div className="relative space-y-8">
            <div className="relative">
              <label className="absolute -top-3 left-6 px-2 bg-[#131314] text-primary font-display text-[11px] tracking-widest z-10">
                SOURCE URL
              </label>
              <div className="relative group">
                <input 
                  type="text"
                  placeholder="https://your-target-domain.com/path"
                  className="w-full h-20 bg-background border border-white/10 rounded-2xl px-8 text-xl text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all duration-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2">
                  <Link2 className="text-white/30" />
                </div>
              </div>
            </div>
            
            <button className="w-full h-16 rounded-xl bg-gradient-to-r from-primary to-secondary text-background font-display font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-3 hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-[0_0_20px_rgba(0,209,255,0.3)]">
              <span>Analyze & Generate</span>
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Bolt size={20} className="fill-current" />
              </motion.div>
            </button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="w-full max-w-4xl mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            mainIcon={<SchemaIcon className="text-primary" />}
            title="Structure Analysis"
            desc="Deep mapping of page hierarchy and semantic nodes."
            delay={0.2}
          />
          <FeatureCard 
            mainIcon={<SparklesIcon className="text-secondary" />}
            title="AI Decomposition"
            desc="Intelligent breakdown of functional components."
            delay={0.3}
          />
          <FeatureCard 
            mainIcon={<CodeIcon className="text-primary" />}
            title="Clean Export"
            desc="Production-ready code and architecture docs."
            delay={0.4}
          />
        </div>

        {/* Decoration */}
        <div className="w-full max-w-5xl mt-16 opacity-20 flex justify-center">
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-32 bg-gradient-to-r from-transparent to-primary" />
            <Hexagon size={20} className="text-primary" />
            <div className="h-[1px] w-32 bg-gradient-to-l from-transparent to-primary" />
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

function FeatureCard({ mainIcon, title, desc, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center group hover:border-primary/30 transition-colors"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-surface/50 mb-4 border border-white/5">
        {mainIcon}
      </div>
      <h3 className="font-display font-medium text-xl mb-2 text-white">{title}</h3>
      <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function SchemaIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2v8"/><path d="m16 12-4-4-4 4"/><rect width="20" height="8" x="2" y="14" rx="2"/>
    </svg>
  );
}

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
  );
}

function CodeIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  );
}
