"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Sales Analytics Dashboard",
    description: "Interactive BI with automated data refresh and anomaly detection.",
    image: "/project1.svg",
    href: "#"
  },
  {
    title: "AI Lead Qualification Bot",
    description: "LLM-based workflow to score and route inbound leads.",
    image: "/project2.svg",
    href: "#"
  },
  {
    title: "ETL + Data Quality Platform",
    description: "Modular pipelines with validation and data contracts.",
    image: "/project3.svg",
    href: "#"
  }
];

export function Projects() {
  return (
    <div>
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">Selected work showcasing analytics and AI automations.</p>
      <div className="grid projects-grid">
        {projects.map((p, i) => (
          <motion.article key={p.title} className="glass project-card scale-hover" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }}>
            <div className="project-media" style={{ backgroundImage: `url(${p.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
            <div className="project-body">
              <h3 style={{ marginBottom: 8 }}>{p.title}</h3>
              <p style={{ marginBottom: 12 }}>{p.description}</p>
              <a className="btn" href={p.href} aria-label={`View ${p.title}`}>
                View Project
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
