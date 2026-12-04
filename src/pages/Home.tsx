import { useCallback, useEffect, useRef } from "react";
import type { Lang } from "../copy/types";
import { site } from "../copy/site";
import { PROJECTS } from "../copy/projects";
import { Sun } from "../Logo";
import { useMotion } from "../motion";
import { Footer, Header, Pic, href, img, useLang, type PageId } from "../ui";
import { Numbers } from "../sections";

/** The opening film: the lighter file on phones, the sharper one on larger screens; still frame first. */
function HeroFilm() {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
    el.src = w <= 900 ? "media/aviva-720.mp4" : w <= 2000 ? "media/aviva-1080.mp4" : "media/aviva-1440.mp4";
    el.play().catch(() => {
      /* autoplay refused: the still frame stays */
    });
  }, []);
  return <video ref={v} className="hero-img" poster="media/aviva-poster.jpg" muted loop playsInline preload="none" aria-hidden="true" />;
}

export function Home() {
  const seo = useCallback((l: Lang) => site[l].home.seo, []);
  const [lang, choose] = useLang(seo);
  const t = site[lang].home;
  const root = useRef<HTMLDivElement>(null);
  useMotion(root, lang);
  const projects = PROJECTS.map((p) => p[lang]);

  return (
    <div ref={root}>
      <Header lang={lang} choose={choose} page="home" />
      <main>
        <section className="hero" id="inicio">
          <div className="hero-media">
            <HeroFilm />
            <div className="hero-veil" />
          </div>
          <div className="hero-in">
            <Sun className="hero-sun" />
            <p className="hero-place hero-rise">{t.hero.place}</p>
            <h1 className="hero-rise">
              <span>{t.hero.h1a}</span>
              <em>{t.hero.h1b}</em>
            </h1>
            <p className="hero-lead hero-rise">{t.hero.lead}</p>
            <div className="hero-cta hero-rise">
              <a className="link-line light" href="#projetos">
                {t.hero.cta}
              </a>
              <a className="link-line light" href={href("contato")}>
                {t.hero.ctaInvest}
              </a>
            </div>
          </div>
          <a className="hero-down" href="#manifesto" aria-label={lang === "pt" ? "Descer" : "Scroll down"}>
            <span />
          </a>
        </section>

        <section className="manifesto" id="manifesto">
          <div className="wrap narrow">
            <p className="manifesto-text rise">{t.statement.text}</p>
            <p className="manifesto-body rise">{t.statement.body}</p>
          </div>
        </section>

        <Numbers items={t.numbers} />

        <section className="values">
          <div className="wrap">
            <h2 className="v-title rise">{t.values.title}</h2>
            <div className="v-grid">
              {t.values.items.map((v) => (
                <div className="v-item rise" key={v.t}>
                  <h3>{v.t}</h3>
                  <p>{v.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio" id="projetos">
          <div className="wrap">
            <div className="split-head">
              <h2 className="display rise">{t.projects.title}</h2>
              <p className="lead rise">{t.projects.lead}</p>
            </div>
          </div>
          <div className="pf-list">
            {projects.map((p, i) => (
              <a className={`pf-item ${i % 2 ? "flip" : ""}`} key={p.slug} href={href(p.slug as PageId)}>
                <figure className="pf-ph reveal">
                  <Pic name={p.card.img} alt="" sizes="(max-width: 960px) 100vw, 62vw" />
                </figure>
                <div className="pf-txt rise">
                  <p className="pf-where">{p.where}</p>
                  <h3>{p.name}</h3>
                  <p className="pf-line">{p.card.line}</p>
                  <p className="pf-status">{p.card.status}</p>
                  <span className="link-line">{t.projects.open}</span>
                </div>
              </a>
            ))}
            <div className="pf-soon rise">
              <Sun className="pf-soon-sun" />
              <div>
                <p className="pf-where">{t.projects.soon.where}</p>
                <h3>{t.projects.soon.name}</h3>
                <p className="pf-line">{t.projects.soon.line}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="invest" id="investir">
          <div className="invest-media">
            <Pic name="eri-land" alt="" />
          </div>
          <div className="wrap">
            <div className="invest-panel glass-dark rise">
              <Sun className="invest-sun" />
              <p className="invest-kicker">{t.invest.kicker}</p>
              <h2 className="display light">{t.invest.h2}</h2>
              <p className="lead light">{t.invest.lead}</p>
              <dl className="i-list">
                {t.invest.items.map((it) => (
                  <div key={it.t}>
                    <dt>{it.t}</dt>
                    <dd>{it.d}</dd>
                  </div>
                ))}
              </dl>
              <a className="link-line light" href={href("contato")}>
                {t.invest.cta}
              </a>
            </div>
          </div>
        </section>

        <section className="about" id="equipe">
          <div className="wrap">
            <div className="split-head">
              <h2 className="display rise">{t.team.title}</h2>
              <p className="lead rise">{t.team.lead}</p>
            </div>
            <div className="team">
              {t.team.members.map((m) => (
                <figure className="member rise" key={m.n}>
                  <div className="member-ph">
                    <img src={img(m.img, 640)} alt={m.n} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>
                    <strong>{m.n}</strong>
                    <span className="member-r">{m.r}</span>
                    <span className="member-d">{m.d}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="wrap cta-in rise">
            <p className="cta-text">{t.cta.text}</p>
            <a className="link-line" href={href("contato")}>
              {t.cta.link}
            </a>
          </div>
        </section>
      </main>
      <Footer lang={lang} projects={projects} />
    </div>
  );
}
