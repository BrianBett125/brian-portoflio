"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Bars3Icon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  FolderOpenIcon,
  HomeIcon,
  UserCircleIcon,
  XMarkIcon,
  CommandLineIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  { href: "/", label: "Home", icon: HomeIcon },
  { href: "/about", label: "About", icon: UserCircleIcon },
  { href: "/projects", label: "Projects", icon: FolderOpenIcon },
  { href: "/blog", label: "Blog", icon: DocumentTextIcon },
  { href: "/now", label: "Now", icon: UserCircleIcon },
  { href: "/contact", label: "Contact", icon: ChatBubbleLeftRightIcon },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  
  const isActive = (path: string) => {
    return pathname === path;
  };

  const closeMenu = () => setMenuOpen(false);
  const openCommandPalette = () => window.dispatchEvent(new Event("open-command-palette"));
  const openSearchFromMenu = () => {
    closeMenu();
    openCommandPalette();
  };

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", closeOnEscape);
    menuRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      menuButton?.focus();
    };
  }, [menuOpen]);

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-foreground/5 shadow-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <Link 
          href="/" 
          className="group relative bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-lg font-bold tracking-tight text-transparent transition-all duration-300 hover:from-accent-secondary hover:to-accent-tertiary sm:text-xl"
          onClick={closeMenu}
        >
          Brian Bett
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary group-hover:w-full transition-all duration-300"></span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`relative inline-flex items-center gap-1.5 py-1 ${isActive(href)
                ? 'text-accent-primary after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-gradient-to-r after:from-accent-primary after:to-accent-secondary'
                : 'text-foreground-secondary hover:text-foreground transition-colors'}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </Link>
          ))}
          <ThemeToggle />
          <button type="button" onClick={openCommandPalette} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-foreground/10 px-3 text-foreground-secondary hover:text-foreground" aria-label="Open command palette">
            <CommandLineIcon className="h-4 w-4" aria-hidden="true" />
            <span>Search</span><kbd className="rounded border border-foreground/20 px-1.5 py-0.5 text-[0.65rem]">Ctrl/⌘ K</kbd>
          </button>
        </nav>
        
        <button
          ref={menuButtonRef}
          className="rounded-full p-2 transition-colors hover:bg-foreground/5 md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? (
            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-ui-inset/30 backdrop-blur-sm z-40 md:hidden"
              aria-label="Close menu overlay"
              onClick={closeMenu}
            />
            <motion.nav 
              id="mobile-menu"
              aria-label="Mobile menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              ref={menuRef}
              className="fixed right-0 top-0 z-50 flex h-full w-80 max-w-[86vw] flex-col gap-3 border-l border-foreground/10 bg-background p-5 shadow-xl md:hidden"
              onKeyDown={(event) => {
                if (event.key !== "Tab") return;
                const focusable = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
                if (!focusable?.length) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
                if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
              }}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-bold text-foreground-secondary">Menu</span>
                <button
                  className="rounded-full p-2 hover:bg-foreground/5"
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                >
                  <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              {navItems.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 text-sm font-semibold ${
                    isActive(href)
                      ? 'border-accent-primary/40 bg-accent-primary/10 text-accent-primary'
                      : 'border-foreground/10 bg-foreground/[0.03] text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {label}
                </Link>
              ))}
              <div className="pt-2 border-t border-foreground/10 mt-2">
                <ThemeToggle />
                <button type="button" onClick={openSearchFromMenu} className="ml-3 inline-flex min-h-11 items-center gap-2 text-foreground-secondary" aria-label="Open command palette">
                  <CommandLineIcon className="h-4 w-4" aria-hidden="true" /> Search (Ctrl/⌘ K)
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
