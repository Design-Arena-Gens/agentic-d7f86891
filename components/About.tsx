"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function About() {
  return (
    <div className="about-wrap">
      <motion.div className="glass" style={{ padding: 24, display: "flex", justifyContent: "center" }} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <Image src="/profile.svg" alt="Veeru" width={180} height={180} className="profile-photo" />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
        <h2 className="section-title">About Me</h2>
        <p>
          I am a data analyst and AI automation developer focused on building reliable, scalable analytics and AI-driven pipelines. I specialize in Python, SQL, machine learning, and modern automation tooling to translate business questions into measurable outcomes.
        </p>
        <p style={{ marginTop: 12 }}>
          I enjoy designing clean data models, crafting intuitive visualizations, and shipping automations that save teams time. I value clarity, minimalism, and performance in everything I build.
        </p>
      </motion.div>
    </div>
  );
}
