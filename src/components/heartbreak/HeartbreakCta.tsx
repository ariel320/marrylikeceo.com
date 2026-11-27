import Link from "next/link";

import { cn } from "@/lib/utils";
import { getHeartbreakCtaHref, isHeartbreakCtaExternal } from "@/config/heartbreak-event";

import styles from "./Heartbreak.module.css";

interface HeartbreakCtaProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

/** Crimson pill that sends people to Luma (or /events until the Luma link is set). */
export const HeartbreakCta = ({ children, className }: HeartbreakCtaProps) => {
  const href = getHeartbreakCtaHref();

  if (isHeartbreakCtaExternal()) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn(styles.cta, className)}>
        {children} <span aria-hidden="true">&rarr;</span>
      </a>
    );
  }

  return (
    <Link href={href} className={cn(styles.cta, className)}>
      {children} <span aria-hidden="true">&rarr;</span>
    </Link>
  );
};
