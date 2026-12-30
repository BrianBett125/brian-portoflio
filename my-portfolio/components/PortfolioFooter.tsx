import { ArrowUpRightIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { profile } from "@/src/content/profile";

const pageLinks = [
  ["Story", "/#story"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["What I build", "/#capabilities"],
  ["Selected work", "/#work"],
  ["Education", "/#education"],
  ["Writing", "/#writing"],
  ["Contact", "/#contact"],
  ["Contact form", "/contact"],
  ["All projects", "/projects"],
  ["All writing", "/blog"],
];

export default function PortfolioFooter() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-main">
        <div className="footer-summary">
          <Link className="footer-brand" href="/#top">{profile.name}</Link>
          <p>Software Engineer building backend and full-stack applications for dependable, practical operations.</p>
          <span><MapPinIcon aria-hidden="true" /> {profile.location}</span>
          <a href={`mailto:${profile.email}`}><EnvelopeIcon aria-hidden="true" /> {profile.email}</a>
        </div>
        <div className="footer-column">
          <h2>On this page</h2>
          {pageLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </div>
        <div className="footer-column">
          <h2>Connect</h2>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon aria-hidden="true" /></a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon aria-hidden="true" /></a>
          <a href="tel:+254728085834">{profile.phone}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Brian Bett Kipkoech</span>
        <span>Built with care in Nairobi, Kenya</span>
      </div>
    </footer>
  );
}
