"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const rotatingTitles = ["Data Analyst", "AI Developer", "Automation Builder"];

export function Hero() {
  const [index, setIndex] = useState(0);
  const title = useMemo(() => rotatingTitles[index % rotatingTitles.length], [index]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => i + 1), 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" aria-label="Hero">
      <div className="shape s1" />
      <div className="shape s2" />
      <div className="shape s3" />

      <div className="container hero-content">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="hero-badges">
            <span className="glass" style={{ padding: "8px 12px", borderRadius: 9999, fontSize: 14, color: "var(--muted)" }}>Minimal ? Elegant ? Premium</span>
            <span className="glass" style={{ padding: "8px 12px", borderRadius: 9999, fontSize: 14, color: "var(--muted)" }}>High Contrast ? High Clarity</span>
          </div>
          <h1 style={{ marginTop: 16 }}>
            Veerendra Kumar (Veeru)
          </h1>
          <h2 className="section-subtitle" style={{ color: "var(--muted)", marginTop: 12 }}>
            Data Analyst & AI Automation Developer
          </h2>
          <motion.div key={title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ marginTop: 6, color: "var(--accent)" }}>
            {title}
          </motion.div>

          <div style={{ marginTop: 28 }}>
            <a className="btn" href="#projects">
              View Projects <FiArrowRight />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
