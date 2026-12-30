"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["Work With Me", "/#work-with-me"],
  ["Story", "/#story"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["What I build", "/#capabilities"],
  ["Work", "/#work"],
  ["Writing", "/#writing"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
];

export default function PortfolioNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = links
      .map(([, href]) => href.includes("#") ? href.split("#")[1] : undefined)
      .filter((id): id is string => Boolean(id));
    const initialSection = window.location.hash.slice(1);
    setActiveSection(sectionIds.includes(initialSection) ? initialSection : sectionIds[0]);

    if (typeof IntersectionObserver === "undefined") return;

    const visibility = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibility.set(entry.target.id, entry.intersectionRatio);
          else visibility.delete(entry.target.id);
        });

        const mostVisible = [...visibility.entries()].sort((a, b) => b[1] - a[1])[0];
        if (mostVisible) setActiveSection(mostVisible[0]);
      },
      { rootMargin: "-12% 0px -68% 0px", threshold: [0, 0.15, 0.35, 0.6, 1] },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [pathname]);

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
          {links.map(([label, href]) => {
            const sectionId = href.includes("#") ? href.split("#")[1] : undefined;
            return (
            <Link
              key={label}
              href={href}
              aria-current={sectionId
                ? pathname === "/" && activeSection === sectionId ? "location" : undefined
                : undefined}
              onClick={() => {
                if (sectionId) setActiveSection(sectionId);
                setMenuOpen(false);
              }}
            >
              {label}
            </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
