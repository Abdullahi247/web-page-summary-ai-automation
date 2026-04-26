'use client';

import { LayoutDashboard, Globe, Database, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  // { icon: LayoutDashboard, label: 'DASHBOARD', href: '/dashboard' },
  { icon: Globe, label: 'ANALYZE', href: '/' },
  // { icon: Database, label: 'HISTORY', href: '/history' },
  // { icon: Settings, label: 'SETTINGS', href: '/settings' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-4 bg-background/80 backdrop-blur-3xl border-t border-white/10 rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center transition-all duration-300",
              isActive 
                ? "text-primary scale-110 drop-shadow-[0_0_8px_rgba(0,209,255,0.6)]" 
                : "text-white/30 hover:text-white/80"
            )}
          >
            <item.icon size={22} className="mb-1" />
            <span className="font-display text-[10px] font-medium tracking-tighter uppercase">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
