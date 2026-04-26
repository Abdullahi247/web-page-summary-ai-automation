'use client';

import { LayoutGrid } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-background/60 backdrop-blur-2xl border-b border-white/10">
      <div className="flex items-center gap-4">
        <button className="text-primary hover:opacity-80 transition-opacity active:scale-95 duration-200">
          <LayoutGrid size={24} />
        </button>
      </div>
      
      <div className="absolute left-1/2 -translate-x-1/2">
        <h1 className="font-display font-black uppercase tracking-widest text-lg text-primary glow-text-cyan">
          ARCHITECT AI
        </h1>
      </div>

      <div className="flex items-center">
        <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/30 relative">
          <Image
            src="https://picsum.photos/seed/avatar5/64/64"
            alt="User Avatar"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </header>
  );
}
