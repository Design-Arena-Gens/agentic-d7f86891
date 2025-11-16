"use client";

import { motion } from "framer-motion";
import { SiPython, SiDjango, SiMysql, SiPandas, SiNumpy } from "react-icons/si";
import { GiArtificialIntelligence } from "react-icons/gi";
import { MdAutoAwesome } from "react-icons/md";

const skills = [
  { icon: <SiPython className="skill-icon" />, label: "Python" },
  { icon: <SiMysql className="skill-icon" />, label: "SQL" },
  { icon: <GiArtificialIntelligence className="skill-icon" />, label: "ML models" },
  { icon: <SiDjango className="skill-icon" />, label: "Django" },
  { icon: <SiPandas className="skill-icon" />, label: "Data Visualization" },
  { icon: <MdAutoAwesome className="skill-icon" />, label: "AI Automations" },
  { icon: <SiNumpy className="skill-icon" />, label: "Data Processing" },
];

export function Skills() {
  return (
    <div>
      <h2 className="section-title">Skills</h2>
      <p className="section-subtitle">Tools and technologies I use frequently.</p>
      <div className="grid skills-grid">
        {skills.map((s, i) => (
          <motion.div key={s.label} className="glass skill-card scale-hover" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}>
            <div>{s.icon}</div>
            <div style={{ fontWeight: 600 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
