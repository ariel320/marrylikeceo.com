"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  /** Seconds to wait before fading in — used to stagger lines in a list. */
  readonly delay?: number;
  readonly as?: "div" | "p" | "li";
}

/** Fades content up once as it scrolls into view. */
export const Reveal = ({ children, className, delay = 0, as = "div" }: RevealProps) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
};
