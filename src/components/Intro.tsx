import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./Reveal";
import { Typewriter } from "./Typewriter";

export function Intro() {
  const reduce = useReducedMotion();
  return (
    <section className="intro" id="top" aria-labelledby="intro-title">
      <div className="wrap intro__grid">
        <div className="intro__text">
          <Reveal as="p" className="mono intro__role">Senior Software Developer · Nascode</Reveal>
          <h1 className="intro__title" id="intro-title" aria-label="I build apps, websites and the software behind them.">
            <Reveal as="span" className="line" delay={0.1}>I build apps, websites</Reveal>
            <span className="line line--accent"><Typewriter text="and the software behind them." delay={1.1} /></span>
          </h1>
          <Reveal as="p" className="intro__lede" delay={0.3}>Mobile apps on Google Play and the App Store, websites and business systems on ASP.NET, Angular and Laravel. Including payments for the Children's Cancer Center of Lebanon and a voting system that handled 2M requests on election day.</Reveal>
          <Reveal className="intro__actions" delay={0.4}>
            <a className="btn btn--fill" href="#work">See the work</a>
            <a className="btn" href="/Ali_Abdelhadi_CV.pdf" target="_blank" rel="noopener">Download CV</a>
          </Reveal>
        </div>
        <motion.figure
          className="intro__media"
          initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <img className="intro__photo" src="/img/ali-avatar.webp" alt="Ali Abdelhadi" width={440} height={440} fetchPriority="high" />
          <figcaption className="mono">Ali Abdelhadi<br />Beirut, Lebanon</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}