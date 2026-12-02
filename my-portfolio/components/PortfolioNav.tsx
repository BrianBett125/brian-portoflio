"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  ["Work With Me", "/#work-with-me"],
  ["Story", "/#story"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["What I build", "/#capabilities"],
  ["Work", "/#work"],
  ["Education", "/#education"],
  ["Writing", "/#writing"],
];

export default function PortfolioNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="portfolio-nav">
      <div className="nav-inner">
        <Link className="nav-brand" href="/#top" onClick={() => setMenuOpen(false)}>
          <Image
            className="nav-brand-mark"
            src="/icon.png"
            alt=""
            width={38}
            height={38}
          />
          <span className="nav-brand-copy">
            <span>Brian Bett</span>
            <small>Software Engineer</small>
          </span>
        </Link>
        <button
          type="button"
          className="nav-menu-button"
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          id="portfolio-navigation"
          aria-label="Primary"
          className={`nav-links${menuOpen ? " nav-links-open" : ""}`}
        >
          {links.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
