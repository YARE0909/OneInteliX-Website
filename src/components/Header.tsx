// components/Header.tsx
'use client';

import Link from 'next/link';
import { Infinity, LayoutGrid, Layers, HomeIcon, Box } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md">
      <div className="container mx-auto max-w-6xl px-4">
        <nav className="mt-4 flex items-center justify-between rounded-2xl glass px-3 py-2">
          <Link href="/" className="flex items-center gap-2 px-2 py-1">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
              <Infinity className="text-white" size={18} />
            </span>
            <span className="text-sm font-semibold tracking-wide">OneInteliX</span>
          </Link>

          <ul className="flex items-center gap-1 sm:gap-2">
            <li>
              <Link href="/" className="btn rounded-xl">
                <HomeIcon size={16} />
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="btn rounded-xl">
                <Layers size={16} />
                About
              </Link>
            </li>
            <li>
              <Link href="/products" className="btn rounded-xl">
                <Box size={16} />
                Products
              </Link>
            </li>
            <li>
              <Link href="/architecture" className="btn rounded-xl">
                <LayoutGrid size={16} />
                Architecture
              </Link>
            </li>
          </ul>

          <div className="ml-2">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
