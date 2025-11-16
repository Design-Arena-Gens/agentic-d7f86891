"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Link href="#" className="link-muted" aria-label="Veeru Home">
            <strong style={{ color: "var(--text)" }}>Veeru</strong>
          </Link>
        </motion.div>
        <nav className="nav-links">
          <Link href="#about" className="link-muted">About</Link>
          <Link href="#skills" className="link-muted">Skills</Link>
          <Link href="#projects" className="link-muted">Projects</Link>
        </nav>
      </div>
    </header>
  );
}
