import { useCallback, useRef, useState } from "react";
import type { L, Lang, Project } from "../copy/types";
import { site, mailto } from "../copy/site";
import { PROJECTS } from "../copy/projects";
import { Sun } from "../Logo";
import { useMotion } from "../motion";
import { Footer, Header, Pic, href, useLang, type PageId } from "../ui";
import { Experience, Finance, Life, Numbers, Story } from "../sections";

/** One page per project, all from the same template; each section shows only when the project has it. */
export function ProjectPage({ data }: { data: L<Project> }) {
  const seo = useCallback((l: Lang) => data[l].seo, [data]);
  const [lang, choose] = useLang(seo);
  const p = data[lang];
  const s = site[lang];
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  useMotion(root, lang);

  const g = p.gallery?.items ?? [];
  const go = (d: number) => setSlide((x) => (x + d + g.length) % g.length);
  const others = PROJECTS.map((x) => x[lang]).filter((x) => x.slug !== p.slug);

  return (
    <div ref={root}>
      <Header lang={lang} choose={choose} page={p.slug as PageId} />
      <main>
        <section className="hero" id="inicio">
          <div className="hero-media">
            <Pic name={p.hero.img} alt="" eager className="hero-img" />
            <div className="hero-veil" />
          </div>
          <div className="hero-in">
            <Sun className="hero-sun" />
            <p className="hero-place hero-rise">{p.hero.place}</p>
            <h1 className="hero-rise">
              <span>{p.hero.h1a}</span>
              <em>{p.hero.h1b}</em>
            </h1>
            <p className="hero-lead hero-rise">{p.hero.lead}</p>
            <div className="hero-cta hero-rise">
              <a className="link-line light" href="#manifesto">
                {lang === "pt" ? "Descobrir" : "Discover"}
              </a>
              <a className="link-line light" href={href("contato")}>
                {s.home.hero.ctaInvest}
              </a>
            </div>
          </div>
          <a className="hero-down" href="#manifesto" aria-label={lang === "pt" ? "Descer" : "Scroll down"}>
            <span />
          </a>
        </section>

        {p.numbers && <Numbers items={p.numbers} />}

        {p.statement && (
          <section className="manifesto" id="manifesto">
            <div className="wrap narrow">
              <p className="manifesto-text rise">{p.statement.text}</p>
              <p className="manifesto-body rise">{p.statement.body}</p>
            </div>
            {p.statement.img && (
              <figure className="statement-img">
                <div className="si-ph reveal">
                  <Pic name={p.statement.img.src} alt={p.statement.img.cap} sizes="100vw" />
                </div>
                <figcaption className="si-cap">{p.statement.img.cap}</figcaption>
              </figure>
            )}
          </section>
        )}

        {p.story && <Story s={p.story} />}

        {p.experience && <Experience e={p.experience} />}

        {p.rows && (
          <section className="principles">
            <div className="wrap">
              <h2 className="p-title rise">{p.rows.title}</h2>
              <div className="p-rows">
                {p.rows.items.map((r) => (
                  <article className="p-row" key={r.t}>
                    <figure className="p-ph reveal">
                      <Pic name={r.img} alt="" sizes="(max-width: 760px) 100vw, 55vw" />
                    </figure>
                    <div className="p-txt rise">
                      {r.meta && <p className="p-meta">{r.meta}</p>}
                      <h3>{r.t}</h3>
                      <p>{r.d}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {(p.facts || g.length > 0) && (
          <section className="project">
            {p.facts && (
              <div className="wrap">
                <div className="project-head">
                  <h2 className="display rise">{p.facts.title}</h2>
                  {p.facts.lead && <p className="lead rise">{p.facts.lead}</p>}
                </div>
              </div>
            )}
            {g.length > 0 && (
              <div className="gallery rise">
                <div className="g-frame">
                  {g.map((x, i) => (
                    <figure key={x.src} className={`g-slide ${i === slide ? "on" : ""}`} aria-hidden={i !== slide}>
                      <Pic name={x.src} alt={x.cap} sizes="100vw" />
                    </figure>
                  ))}
                  <button className="g-btn g-prev" onClick={() => go(-1)} aria-label={lang === "pt" ? "Imagem anterior" : "Previous image"}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                  </button>
                  <button className="g-btn g-next" onClick={() => go(1)} aria-label={lang === "pt" ? "Próxima imagem" : "Next image"}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
                <div className="g-bar">
                  <p className="g-cap" aria-live="polite">
                    {g[slide].cap}
                  </p>
                  <div className="g-dots">
                    {g.map((x, i) => (
                      <button key={x.src} className={i === slide ? "on" : ""} onClick={() => setSlide(i)} aria-label={`${i + 1} / ${g.length}`} />
                    ))}
                  </div>
                </div>
                {p.gallery?.note && <p className="g-note">{p.gallery.note}</p>}
              </div>
            )}
            {p.facts && (
              <div className="wrap">
                <dl className="details rise">
                  {p.facts.items.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                {p.facts.note && <p className="facts-note">{p.facts.note}</p>}
                {p.facts.plan && (
                  <figure className="plan rise">
                    <img src={`img/${p.facts.plan.src}-1600.webp`} srcSet={`img/${p.facts.plan.src}-800.webp 800w, img/${p.facts.plan.src}-1600.webp 1600w, img/${p.facts.plan.src}-2400.webp 2400w`} sizes="(max-width: 960px) 100vw, 1100px" alt={p.facts.plan.cap} loading="lazy" decoding="async" />
                    <figcaption>{p.facts.plan.cap}</figcaption>
                  </figure>
                )}
              </div>
            )}
          </section>
        )}

        {p.finance && <Finance f={p.finance} />}

        {p.panel && (
          <section className="invest">
            <div className="invest-media">
              <Pic name={p.panel.img} alt="" />
            </div>
            <div className="wrap">
              <div className="invest-panel glass-dark rise">
                <Sun className="invest-sun" />
                <p className="invest-kicker">{p.panel.kicker}</p>
                <h2 className="display light">{p.panel.h2}</h2>
                <p className="lead light">{p.panel.lead}</p>
                <dl className="i-list">
                  {p.panel.items.map((it) => (
                    <div key={it.t}>
                      <dt>{it.t}</dt>
                      <dd>{it.d}</dd>
                    </div>
                  ))}
                </dl>
                <a className="link-line light" href={mailto(`${s.contact.investSubject} (${p.name})`, s.contact.investBody)}>
                  {lang === "pt" ? "Solicitar a apresentação privada" : "Request the private presentation"}
                </a>
              </div>
            </div>
          </section>
        )}

        {p.life && <Life l={p.life} />}

        {p.place && (
          <section className="place">
            <div className="wrap">
              <div className="split-head">
                <h2 className="display rise">{p.place.h2}</h2>
                <p className="lead rise">{p.place.lead}</p>
              </div>
              <div className="mosaic">
                {p.place.imgs.map((m, i) => (
                  <figure className={`m m${i + 1} reveal`} key={m.src + i}>
                    <Pic name={m.src} alt={m.cap} sizes={i === 0 ? "(max-width: 640px) 100vw, 60vw" : "(max-width: 640px) 50vw, 40vw"} />
                    <figcaption>{m.cap}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="more">
          <div className="wrap">
            <div className="more-head">
              <h2 className="rise">{lang === "pt" ? "Outros projetos" : "Other projects"}</h2>
              <a className="link-line rise" href={href("home", "#projetos")}>
                {s.nav.back}
              </a>
            </div>
            <div className="more-grid">
              {others.map((o) => (
                <a className="more-card rise" key={o.slug} href={href(o.slug as PageId)}>
                  <div className="more-ph">
                    <Pic name={o.card.img} alt="" sizes="(max-width: 760px) 100vw, 50vw" />
                  </div>
                  <p className="more-where">{o.where}</p>
                  <h3>{o.name}</h3>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="wrap cta-in rise">
            <p className="cta-text">{s.home.cta.text}</p>
            <a className="link-line" href={href("contato")}>
              {s.home.cta.link}
            </a>
          </div>
        </section>
      </main>
      <Footer lang={lang} projects={PROJECTS.map((x) => x[lang])} />
    </div>
  );
}
