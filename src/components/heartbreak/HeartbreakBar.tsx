"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { COPY } from "@/constants/copy";
import { HEARTBREAK_EVENT, isHeartbreakDateSet } from "@/config/heartbreak-event";

import { HeartbreakCta } from "./HeartbreakCta";
import styles from "./Heartbreak.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Sticky bottom bar: appears once the hero scrolls away, tucks away again
 * while the final "Come join me" section is on screen.
 */
export const HeartbreakBar = () => {
  const [heroInView, setHeroInView] = useState(true);
  const [finalInView, setFinalInView] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("heartbreak-hero");
    const finalEl = document.getElementById("heartbreak-final");
    const observers: IntersectionObserver[] = [];

    if (heroEl) {
      const o = new IntersectionObserver(([e]) => setHeroInView(e.isIntersecting));
      o.observe(heroEl);
      observers.push(o);
    }
    if (finalEl) {
      const o = new IntersectionObserver(([e]) => setFinalInView(e.isIntersecting));
      o.observe(finalEl);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const visible = !heroInView && !finalInView;
  const when = isHeartbreakDateSet()
    ? `${HEARTBREAK_EVENT.dateDisplay.replace(/,?\s*\d{4}$/, "")} · ${HEARTBREAK_EVENT.timeDisplay}`
    : COPY.heartbreak.hero.dateTba;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className={styles.bar}
          role="complementary"
          aria-label="Reserve your place"
        >
          <div className={styles.barInner}>
            <div className={styles.barCopy}>
              <p className={styles.barLabel}>{COPY.heartbreak.bar.label}</p>
              <p className={styles.barTitle}>{COPY.heartbreak.hero.headlineTitle}</p>
              <p className={styles.barWhen}>{when}</p>
            </div>
            <HeartbreakCta className={styles.barCta}>{COPY.heartbreak.hero.cta}</HeartbreakCta>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
