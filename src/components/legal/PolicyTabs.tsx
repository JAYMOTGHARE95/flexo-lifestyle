'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, ShieldCheck, RotateCcw, Truck } from 'lucide-react';

const POLICY_LINKS = [
  { name: 'Terms & Conditions', href: '/terms', icon: FileText },
  { name: 'Privacy Policy', href: '/privacy', icon: ShieldCheck },
  { name: 'Return & Refund Policy', href: '/refund-policy', icon: RotateCcw },
  { name: 'Shipping Policy', href: '/shipping', matchAlt: '/shipping-policy', icon: Truck },
];

export default function PolicyTabs() {
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
      {POLICY_LINKS.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href || (item.matchAlt && pathname === item.matchAlt);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
              isActive
                ? 'bg-gold-400 text-black border-gold-400 shadow-lg'
                : 'bg-zinc-900/70 text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:text-white'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
