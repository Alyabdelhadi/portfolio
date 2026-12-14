import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { more, srcSet640, type Project } from "../data/catalog";
import { useLit } from "./useLit";

/** The non-featured projects as cards: one picture, name, credit, link. */
export function Shelf({ projects }: { projects: Project[] }) {
  return (
    <div className="wrap shelf">
      <h3 className="archive__title">More shipped work</h3>
      <ul className="shelf__grid">
        {projects.map((p) => {
          const body = (
            <>
              <div className={`shelf__pic${p.images ? " shelf__pic--app" : ""}`}>
                {p.images
                  ? p.images.map((src) => <img key={src} src={src} srcSet={srcSet640(src)} sizes="100px" alt={`${p.name} app screen`} loading="lazy" decoding="async" width={640} height={1385} />)
                  : p.image && <img src={p.image.replace(/\.webp$/, "-640.webp")} srcSet={srcSet640(p.image.replace(/\.webp$/, "-640.webp"))} sizes="(max-width: 640px) 100vw, 320px" alt={`${p.name} screenshot`} loading="lazy" decoding="async" width={640} height={400} />}
              </div>
              <p className="mono shelf__cat">{p.category}</p>
              <h4 className="shelf__name">{p.name} <span>{p.kind}</span></h4>
              <p className="mono shelf__meta">{p.at ? `Built at ${p.at}` : " "}{p.link && <span aria-hidden="true">View ↗</span>}</p>
            </>
          );
          return (
            <li key={p.id} id={p.id}>
              {p.link ? <a className="shelf__card" href={p.link} target="_blank" rel="noopener">{body}</a> : <div className="shelf__card">{body}</div>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Archive() {
  const ref = useRef<HTMLDivElement>(null);
  const lit = useLit(ref);
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className={`archive${lit ? " is-on" : ""}`}>
      <div className="wrap">
        <i className="node" />
        <h3 className="archive__title">More systems</h3>
        <motion.ol
          className="archive__list"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ staggerChildren: 0.06 }}
        >
          {more.map((a) => (
            <motion.li key={a.name} variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }}>
              <span className="archive__name">{a.link ? <a href={a.link} target="_blank" rel="noopener">{a.name} ↗</a> : a.name}</span>
              <span className="archive__kind">{a.kind}</span>
              <span className="mono archive__platform">{a.platform}</span>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </div>
  );
}