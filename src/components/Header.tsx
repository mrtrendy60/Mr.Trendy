"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#collections", label: "Collections" },
  { href: "#trends", label: "Trends" },
  { href: "#about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const candidates = useMemo(() => ["/logo.png", "/logo.jpg", "/logo.jpeg", "/logo.webp"], []);
  const [srcIdx, setSrcIdx] = useState(0);

  // If an error occurs, try the next candidate path
  useEffect(() => {
    if (!logoError) return;
    if (srcIdx < candidates.length - 1) {
      setSrcIdx((i) => i + 1);
      setLogoError(false);
    }
  }, [logoError, srcIdx, candidates.length]);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-black/40 dark:supports-[backdrop-filter]:bg-black/40 supports-[backdrop-filter]:bg-white/60 border-b border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="#home" className="group flex items-center gap-2 font-bold text-xl tracking-wide">
          {!logoError && (
            <Image
              src={candidates[srcIdx]}
              alt="MR.TRENDY logo"
              width={36}
              height={36}
              className="rounded-full transition drop-shadow-none group-hover:drop-shadow-[0_0_10px_#ff0054]"
              priority
              onError={() => setLogoError(true)}
            />
          )}
          <span>MR.</span><span className="text-[#ff0054]">TRENDY</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-[#ff0054] transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button aria-label="Open menu" className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/10 bg-white/5 hover:bg-white/10" onClick={() => setOpen(true)}>
            <Menu size={18} />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/80">
          <div className="absolute right-4 top-4">
            <button aria-label="Close menu" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/10 bg-white/5 hover:bg-white/10" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="mt-24 flex flex-col items-center gap-6 text-lg">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="hover:text-[#ff0054] transition-colors">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

