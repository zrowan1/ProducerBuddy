"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Music2, Bookmark } from "lucide-react";

const navLinks = [
  { href: "/chords", label: "Chords" },
  { href: "/bpm", label: "BPM" },
  { href: "/sound-design", label: "Sound Design" },
  { href: "/key-scale", label: "Key & Scale" },
  { href: "/sample-chop", label: "Sample Chop" },
  { href: "/groove", label: "Groove" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold text-lg flex-shrink-0"
        >
          <Music2 className="w-5 h-5 text-accent-violet" />
          <span className="bg-gradient-to-r from-accent-violet to-accent-cyan bg-clip-text text-transparent">
            ProducerBuddy
          </span>
        </Link>

        <ul className="flex items-center gap-0.5 overflow-x-auto">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href} className="flex-shrink-0">
                <Link
                  href={href}
                  className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-accent-violet/20 text-accent-violet"
                      : "text-text-secondary hover:text-text-primary hover:bg-surface-elevated"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
          <li className="flex-shrink-0 ml-1">
            <Link
              href="/favourites"
              className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 ${
                pathname === "/favourites"
                  ? "bg-accent-violet/20 text-accent-violet"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-elevated"
              }`}
            >
              <Bookmark size={13} />
              Saved
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
