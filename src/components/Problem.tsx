import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { srcSet640, type Project } from "../data/catalog";
import { Reveal } from "./Reveal";
import { Flow } from "./Flow";
import { FanIn } from "./FanIn";
import { useLit } from "./useLit";

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="phone">
      <div className="phone__body">
        <img src={src} srcSet={srcSet640(src)} sizes="(max-width: 640px) 30vw, 170px" alt={alt} loading="lazy" decoding="async" width={640} height={1385} />
      </div>
    </figure>
  );
}

/** Websites: a laptop with the mobile view on a phone in front. Apps: phones side by side. */
function Shot({ project: p }: { project: Project }) {
  const alt = p.imageAlt ?? p.name;
  if (p.images) return (
    <div className="stage stage--app" role="group" aria-label={alt}>
      {p.images.map((src, k) => <Phone key={src} src={src} alt={`${alt}, screen ${k + 1} of ${p.images!.length}`} />)}
    </div>
  );
  if (!p.image) return null;
  return (
    <div className={`stage stage--${p.mobile ? "web" : "laptop"}`}>
      <figure className="laptop">
        <div className="laptop__lid">
          {/* Wide screenshots also ship a 640px copy (name-640.webp) so smaller layouts don't download the full 1280px file. */}
          <img
            src={p.image}
            srcSet={`${p.image.replace(/\.webp$/, "-640.webp")} 640w, ${p.image} 1280w`}
            sizes="(max-width: 900px) 100vw, 640px"
            alt={alt}
            loading="lazy"
            decoding="async"
            width={1280}
            height={800}
          />
        </div>
        <div className="laptop__base" aria-hidden="true" />
      </figure>
      {p.mobile && <Phone src={p.mobile} alt={`${p.name} on a phone`} />}
    </div>
  );
}

export function Problem({ project: p, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const lit = useLit(ref);
  const reduce = useReducedMotion();
  return (
    <article ref={ref} className={`problem${lit ? " is-on" : ""}`} id={p.id} aria-labelledby={`q-${p.id}`}>
      <div className="wrap problem__grid">
        <i className="node node--big" />
        <div className="problem__ask">
          <p className="mono problem__num">{String(index).padStart(2, "0")}</p>
          <p className="mono problem__cat">{p.category}</p>
          <Reveal as="h3" className="problem__q" id={`q-${p.id}`}>{p.question}</Reveal>
          {p.fanIn && <FanIn />}
        </div>
        <div className="problem__answer">
          <p className="mono problem__arrow" aria-hidden="true">↓ The system</p>
          <Reveal as="h4" className="system__name">{p.name} <span>{p.kind}</span></Reveal>
          {p.at && <p className="mono system__credit">Built at {p.at}</p>}
          <Reveal as="p" className="system__desc" delay={0.1}>{p.description}</Reveal>
          <Flow steps={p.flow} live={p.live} />
          <motion.ul
            className="tags mono"
            aria-label="Focus and technology"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ staggerChildren: 0.05, delayChildren: 0.2 }}
          >
            {p.focus.map((t) => (
              <motion.li key={t} variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}>{t}</motion.li>
            ))}
          </motion.ul>
          <div className="problem__media"><Shot project={p} /></div>
          {p.link
            ? <a className="btn btn--sm" href={p.link} target="_blank" rel="noopener">View system</a>
            : <span className="mono system__status">Private system · not publicly linked</span>}
        </div>
      </div>
    </article>
  );
}