"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { homeCopy, homeNavigation } from "@/src/content/home-copy";
import { profile } from "@/src/content/profile";
import { motionTokens } from "@/src/content/design-system";
import ThemeToggle from "@/components/ThemeToggle";
import styles from "./PortfolioNav.module.css";

export default function PortfolioNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = homeNavigation.map((item) => item.sectionId);
    const initialSection = window.location.hash.slice(1);
    setActiveSection(sectionIds.some((id) => id === initialSection) ? initialSection : sectionIds[0]);

    const isAtPageBottom = () => {
      const { scrollHeight } = document.documentElement;
      return scrollHeight > window.innerHeight && window.scrollY + window.innerHeight >= scrollHeight - 48;
    };

    const updateFromScroll = () => {
      if (isAtPageBottom() && sectionIds.includes("contact")) {
        setActiveSection("contact");
      }
    };

    if (typeof IntersectionObserver !== "undefined") {
      const visibility = new Map<string, number>();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visibility.set(entry.target.id, entry.intersectionRatio);
            else visibility.delete(entry.target.id);
          });

          if (isAtPageBottom() && sectionIds.includes("contact")) {
            setActiveSection("contact");
            return;
          }

          const mostVisible = [...visibility.entries()].sort((a, b) => b[1] - a[1])[0];
          if (mostVisible) setActiveSection(mostVisible[0]);
        },
        { rootMargin: "-12% 0px -68% 0px", threshold: [0, 0.15, 0.35, 0.6, 1] },
      );

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      });

      window.addEventListener("scroll", updateFromScroll, { passive: true });
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", updateFromScroll);
      };
    }

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateFromScroll);
  }, [pathname]);

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className={styles.inner}>
        <Link className={styles.brand} href="/#top" onClick={() => setMenuOpen(false)}>
          <Image
            className={styles.brandMark}
            src="/icon.png"
            alt=""
            width={38}
            height={38}
          />
          <span className={styles.brandCopy}>
            <span>{homeCopy.brandName}</span>
            <small>{homeCopy.brandRole}</small>
          </span>
        </Link>
        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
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
          className={`${styles.links}${menuOpen ? ` ${styles.linksOpen}` : ""}`}
        >
          {homeNavigation.map(({ label, href, sectionId }) => {
            return (
            <Link
              key={label}
              href={href}
              className={sectionId === "contact" ? styles.contactCta : undefined}
              aria-current={pathname === "/" && activeSection === sectionId ? "location" : undefined}
              onClick={() => {
                if (sectionId) setActiveSection(sectionId);
                setMenuOpen(false);
              }}
            >
              {label}
                {pathname === "/" && activeSection === sectionId && sectionId !== "contact" && <motion.span className={styles.activeIndicator} layoutId="active-home-section" transition={motionTokens.spring} aria-hidden="true" />}
            </Link>
            );
          })}
        </nav>
        <div className={styles.actions}>
          <div className={styles.socialLinks}>
            <a
              className={styles.socialLink}
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Image className={styles.githubMark} src="/icons/github.svg" alt="" width={16} height={16} aria-hidden="true" />
            </a>
            <a
              className={styles.socialLink}
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Image src="/icons/linkedin-in-white.png" alt="" width={16} height={15} aria-hidden="true" />
            </a>
          </div>
          <ThemeToggle className={styles.themeButton} />
          <button
            type="button"
            className={styles.commandButton}
            aria-label="Open command palette, Command K"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
          >
            <span>⌘K</span>
          </button>
        </div>
      </div>
    </header>
  );
}
