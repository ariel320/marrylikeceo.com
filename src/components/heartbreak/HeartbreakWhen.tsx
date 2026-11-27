import { LocalEventTime } from "@/components/oct27/LocalEventTime";
import { COPY } from "@/constants/copy";
import { HEARTBREAK_EVENT, isHeartbreakDateSet } from "@/config/heartbreak-event";
import { cn } from "@/lib/utils";

import styles from "./Heartbreak.module.css";

interface HeartbreakWhenProps {
  readonly className?: string;
  readonly centered?: boolean;
}

/** Big "LIVE EVENT" badge with a pulsing dot. */
const LiveLabel = () => (
  <span className={styles.live}>
    <span className={styles.liveDot} aria-hidden="true" />
    {COPY.heartbreak.hero.liveLabel}
  </span>
);

/** Date · time line, plus the visitor's own local time. Shows "Date announced soon" until the config is filled in. */
export const HeartbreakWhen = ({ className, centered = false }: HeartbreakWhenProps) => {
  if (!isHeartbreakDateSet()) {
    return (
      <p className={cn(styles.when, centered && styles.whenCentered, className)}>
        <LiveLabel />
        <span className={styles.whenMain}>{COPY.heartbreak.hero.dateTba}</span>
      </p>
    );
  }

  const easternLabel = HEARTBREAK_EVENT.timeDisplay.replace(/\s*ET$/i, "");

  return (
    <p className={cn(styles.when, centered && styles.whenCentered, className)}>
      <LiveLabel />
      <span className={styles.whenMain}>
        {HEARTBREAK_EVENT.dayOfWeek}, {HEARTBREAK_EVENT.dateDisplay}
        <span className={styles.whenDot} aria-hidden="true">&middot;</span>
        <span className={styles.whenTime}>{HEARTBREAK_EVENT.timeDisplay}</span>
      </span>
      <span className={styles.whenLocal}>
        <LocalEventTime iso={HEARTBREAK_EVENT.dateISO} fixedLabel={easternLabel} fallback="" noteClassName={styles.hidden} />
      </span>
    </p>
  );
};
