import { ReactNode } from "react";
import { motion } from "motion/react";

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  delay?: number;
}

export function Section({ id, className = "", children, delay = 0 }: SectionProps) {
  return (
    <motion.section
      id={id}
      className={`py-24 px-6 md:px-12 max-w-7xl mx-auto w-full relative ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
