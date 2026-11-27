import Image from "next/image";

import { COPY } from "@/constants/copy";

import { HeartbreakCta } from "./HeartbreakCta";
import { HeartbreakWhen } from "./HeartbreakWhen";
import { Reveal } from "./Reveal";
import styles from "./Heartbreak.module.css";

const C = COPY.heartbreak;

/* ── Hero: copy left, Ariel's portrait dissolving into navy on the right ── */
export const HeartbreakHero = () => (
  <section id="heartbreak-hero" className={styles.hero}>
    <div className={styles.heroPhoto}>
      <Image
        src="/images/ariel-band.jpg"
        alt={C.hero.imageAlt}
        fill
        priority
        quality={90}
        sizes="(max-width: 899px) 100vw, 58vw"
        className={styles.heroImg}
      />
    </div>

    <div className={styles.heroInner}>
      <Reveal className={styles.heroCopy}>
        <p className={styles.heroEyebrow}>
          <span className={styles.liveDot} aria-hidden="true" />
          <span>
            {C.hero.eyebrowParts[0]} <strong className={styles.free}>{C.hero.eyebrowParts[1]}</strong>{" "}
            {C.hero.eyebrowParts[2]}
          </span>
        </p>
        <h1 className={styles.heroTitle}>
          <span>{C.hero.headline}</span>
          <em>{C.hero.headlineAccent}</em>
        </h1>
        <HeartbreakWhen live={false} />
        <p className={styles.heroSub}>{C.hero.subhead}</p>
        <HeartbreakCta>{C.hero.cta}</HeartbreakCta>
      </Reveal>
    </div>
  </section>
);

/* ── The letter: "Have you ever wondered…" through "When will it be my turn?" ── */
export const HeartbreakLetter = () => {
  const { letter } = C;
  return (
    <section className={`${styles.section} ${styles.sectionDark}`}>
      <div className={styles.narrow}>
        <Reveal as="p" className={styles.lead}>
          {letter.opening}
        </Reveal>

        <Reveal className={styles.loveWord}>
          <span className={styles.loveRule} aria-hidden="true" />
          <span>{letter.word}</span>
          <span className={styles.loveRule} aria-hidden="true" />
        </Reveal>

        <ul className={styles.perhapsList}>
          {letter.perhaps.map((line, i) => (
            <Reveal as="li" key={line} delay={i * 0.12} className={styles.perhaps}>
              {line}
            </Reveal>
          ))}
        </ul>

        <Reveal as="p" className={styles.body}>
          {letter.orPerhaps}
        </Reveal>

        <Reveal as="p" className={styles.missing}>
          {letter.missing}
        </Reveal>

        <ul className={styles.someoneList}>
          {letter.someone.map((line, i) => (
            <Reveal as="li" key={line} delay={i * 0.12} className={styles.someone}>
              {line}
            </Reveal>
          ))}
        </ul>

        <Reveal className={styles.turn}>
          <p className={styles.quiet}>{letter.quiet}</p>
          <p className={styles.question}>{letter.question}</p>
        </Reveal>
      </div>
    </section>
  );
};

/* ── "What if your greatest love story is still ahead of you?" ── */
export const HeartbreakImagine = () => {
  const { imagine } = C;
  return (
    <section className={styles.section}>
      <div className={styles.split}>
        <Reveal className={styles.splitPhoto}>
          <div className={styles.photoFrame}>
            <Image
              src="/images/ariel-study.jpg"
              alt={imagine.imageAlt}
              fill
              sizes="(max-width: 899px) 100vw, 40vw"
              className={styles.photoImg}
            />
          </div>
          <p className={styles.caption}>{imagine.caption}</p>
        </Reveal>

        <div className={styles.splitCopy}>
          <Reveal>
            <h2 className={styles.h2}>
              {imagine.headline} <em>{imagine.headlineAccent}</em>
            </h2>
          </Reveal>
          <ul className={styles.imagineList}>
            {imagine.items.map((line, i) => {
              const rest = line.replace(/^Imagine\s+/, "");
              return (
                <Reveal as="li" key={line} delay={i * 0.1} className={styles.imagine}>
                  <em className={styles.imagineWord}>Imagine</em> {rest}
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* ── "I want to invite you on a new adventure." + what we'll explore ── */
export const HeartbreakInvite = () => {
  const { invite } = C;
  return (
    <section className={`${styles.section} ${styles.sectionDark}`}>
      <div className={styles.wide}>
        <Reveal className={styles.head}>
          <p className={styles.eyebrow}>{invite.eyebrow}</p>
          <h2 className={styles.h2}>
            {invite.headline} <em>{invite.headlineAccent}</em>
          </h2>
          <p className={styles.intro}>{invite.intro}</p>
          <p className={styles.listLead}>{invite.listLead}</p>
        </Reveal>

        <ol className={styles.cards}>
          {invite.items.map((item, i) => (
            <Reveal as="li" key={item} delay={(i % 3) * 0.1} className={styles.card}>
              <span className={styles.cardNum}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.cardText}>{item}</span>
            </Reveal>
          ))}
        </ol>

        <div className={styles.center}>
          <HeartbreakCta>{invite.cta}</HeartbreakCta>
        </div>
      </div>
    </section>
  );
};

/* ── "You have the power to choose." ── */
export const HeartbreakChoose = () => {
  const { choose } = C;
  return (
    <section className={`${styles.section} ${styles.chooseBand}`}>
      <div className={styles.narrow}>
        <Reveal as="p" className={styles.chooseLead}>
          {choose.lead}
        </Reveal>

        <Reveal as="p" className={styles.statement}>
          {choose.statement} <em>{choose.statementAccent}</em>
        </Reveal>

        <div className={styles.notAbout}>
          {choose.notAbout.map((line, i) => (
            <Reveal as="p" key={line} delay={i * 0.12} className={styles.notLine}>
              {line}
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className={styles.isAbout}>
          {choose.isAbout}
        </Reveal>

        <div className={styles.closing}>
          {choose.closing.map((line) => (
            <Reveal as="p" key={line} className={styles.body}>
              {line}
            </Reveal>
          ))}
          <Reveal as="p" className={styles.chapter}>
            {choose.chapter}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ── "Come join me." ── */
export const HeartbreakFinal = () => {
  const { final } = C;
  return (
    <section id="heartbreak-final" className={`${styles.section} ${styles.final}`}>
      <Reveal className={styles.finalInner}>
        <p className={styles.join}>{final.invite}</p>
        <span className={styles.finalRule} aria-hidden="true" />
        <p className={styles.eyebrow}>{final.brand}</p>
        <h2 className={styles.finalTitle}>{final.title}</h2>
        <HeartbreakWhen centered />
        <HeartbreakCta className={styles.finalCta}>
          <span className={styles.ctaLong}>{final.cta}</span>
          <span className={styles.ctaShort}>{final.ctaShort}</span>
        </HeartbreakCta>
        <p className={styles.sign}>
          <span className={styles.signName}>{final.signature}</span>
          <span className={styles.signRole}>{final.signatureRole}</span>
        </p>
      </Reveal>
    </section>
  );
};
