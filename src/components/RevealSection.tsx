"use client";

import React from "react";
import { motion } from "motion/react";

export function RevealSection({
  children,
  className = "",
  delay = 0,
  id,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  ariaLabel?: string;
}) {
  return (
    <motion.section
      id={id}
      aria-label={ariaLabel}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
