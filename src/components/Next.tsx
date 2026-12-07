import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { useLit } from "./useLit";

/** The address is joined in the browser after load, so it never appears in the HTML that scrapers read. */
function useMailto() {
  const [href, setHref] = useState("#contact");
  useEffect(() => setHref(`mailto:${["Aliabdelhadi64", "gmail.com"].join("@")}`), []);
  return href;
}

export function Next() {
  const mailto = useMailto();
  const ref = useRef<HTMLElement>(null);
  const lit = useLit(ref, "0px 0px -8% 0px");
  return (
    <section className="section next" id="contact" aria-labelledby="next-title">
      <div className="wrap">
        <Reveal as="p" className="mono next__label">Next</Reveal>
        <h2 className="display display--xl" id="next-title">
          <Reveal as="span" className="line">What's the</Reveal>
          <Reveal as="span" className="line" delay={0.1}>next problem?</Reveal>
        </h2>
        <div className="doors">
          <Reveal className="door">
            <p className="mono door__label">Hiring for a role?</p>
            <p className="door__text">Senior mobile and full-stack developer: Kotlin, Flutter, ASP.NET, Angular and Laravel, from architecture to store release.</p>
            <div className="door__actions">
              <a className="btn btn--fill btn--sm" href="/Ali_Abdelhadi_CV.pdf" target="_blank" rel="noopener">Download CV</a>
              <a className="btn btn--sm" href={mailto === "#contact" ? mailto : `${mailto}?subject=A%20role%20for%20you`}>Email me</a>
            </div>
          </Reveal>
          <Reveal className="door" delay={0.1}>
            <p className="mono door__label">Have a project?</p>
            <p className="door__text">I take on a few select projects alongside my role: mobile apps, websites, business systems and payment integrations.</p>
            <div className="door__actions">
              <a className="btn btn--fill btn--sm" href="https://wa.me/96176618326?text=Hi%20Ali%2C%20I%20have%20something%20that%20needs%20to%20be%20built." target="_blank" rel="noopener">WhatsApp</a>
              <a className="btn btn--sm" href="https://www.upwork.com/freelancers/~01d5c9aedd93a8436a" target="_blank" rel="noopener">Upwork</a>
            </div>
          </Reveal>
        </div>
        <address ref={ref} className={`contact mono${lit ? " is-on" : ""}`}>
          <i className="node" />
          <a href={mailto}>Email me</a>
          <a href="tel:+96176618326">+961 76 618326</a>
          <span>Beirut, Lebanon</span>
          <span className="social">
            <a href="https://github.com/Alyabdelhadi" target="_blank" rel="noopener" aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/alyabdelhadi/" target="_blank" rel="noopener" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
              LinkedIn
            </a>
          </span>
        </address>
        <nav className="mono colophon services-links" aria-label="Services">
          <a href="/services/flutter-app-development">Flutter &amp; mobile apps</a>
          <a href="/services/payment-integration">Payment integration</a>
          <a href="/services/web-development">Web &amp; .NET development</a>
          <a href="/services/ai-automation">AI &amp; automation</a>
        </nav>
        <p className="mono colophon">© {new Date().getFullYear()} Ali Abdelhadi · Senior software developer in Beirut, Lebanon</p>
      </div>
    </section>
  );
}