import type { Fig, Pic as PicT, Project } from "./copy/types";
import { Pic } from "./ui";

/** Keeps "≈ €60 M" and "€1 800/m²" on one line. */
const nb = (v: string) => v.replace(/(≈|€[\d.,–]+|\d) (?=[\dM€m])/g, "$1\u00a0");

/** A dark band of large figures: what the project is, at a glance. */
export function Numbers({ items, id }: { items: Fig[]; id?: string }) {
  return (
    <section className="numbers" id={id}>
      <div className={`wrap n-grid n${items.length}`}>
        {items.map((n) => (
          <div className="n-item rise" key={n.k}>
            <span className="n-v">{nb(n.v)}</span>
            <span className="n-k">{n.k}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The place in full-screen chapters: one photograph each, the text on frosted glass. */
export function Story({ s }: { s: NonNullable<Project["story"]> }) {
  return (
    <section className="story">
      <div className="wrap story-head">
        <p className="kicker rise">{s.kicker}</p>
        <h2 className="display rise">{s.h2}</h2>
        <p className="lead rise">{s.lead}</p>
      </div>
      {s.chapters.map((c, i) => (
        <article className={`chapter ${i % 2 ? "r" : ""}`} key={c.h}>
          <div className="ch-media">
            <Pic name={c.img} alt="" sizes="100vw" />
          </div>
          <div className="wrap ch-in">
            <div className="ch-card glass-dark rise">
              <p className="ch-tag">{c.tag}</p>
              <h3>{c.h}</h3>
              <p>{c.d}</p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

/** The investment case: four headline figures, the tables behind them and the basis of the numbers. */
export function Finance({ f }: { f: NonNullable<Project["finance"]> }) {
  return (
    <section className="finance" id="numeros">
      <div className="wrap">
        <div className="fin-head">
          <p className="kicker rise">{f.kicker}</p>
          <h2 className="display rise">{f.h2}</h2>
          <p className="lead rise">{f.lead}</p>
        </div>
        <div className="kpis">
          {f.kpis.map((k) => (
            <div className="kpi rise" key={k.k}>
              <span className="kpi-k">{k.k}</span>
              <span className="kpi-v">{nb(k.v)}</span>
              {k.s && <span className="kpi-s">{k.s}</span>}
            </div>
          ))}
        </div>
        <div className={`fin-tables t${f.tables.length}`}>
          {f.tables.map((t) => (
            <div className="fin-table rise" key={t.title}>
              <h3>{t.title}</h3>
              <dl>
                {t.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{nb(v)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="fin-note">{f.note}</p>
      </div>
    </section>
  );
}

/** Everyday life in the place: a large, uneven mosaic of photographs. */
export function Life({ l }: { l: { h2: string; lead: string; imgs: PicT[] } }) {
  return (
    <section className="life">
      <div className="wrap">
        <div className="split-head">
          <h2 className="display rise">{l.h2}</h2>
          <p className="lead rise">{l.lead}</p>
        </div>
        <div className="life-grid">
          {l.imgs.map((m, i) => (
            <figure className={`lf lf${i + 1} reveal`} key={m.src}>
              <Pic name={m.src} alt={m.cap} sizes="(max-width: 640px) 100vw, 40vw" />
              <figcaption>{m.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A day in the place: one wide image, then pairs, each with a title and a line. */
export function Experience({ e }: { e: NonNullable<Project["experience"]> }) {
  return (
    <section className="experience">
      <div className="wrap">
        <div className="exp-head">
          <p className="kicker rise">{e.kicker}</p>
          <h2 className="display rise">{e.h2}</h2>
          <p className="lead rise">{e.lead}</p>
        </div>
        <div className="exp-grid">
          {e.items.map((x, i) => (
            <figure className={`exp ${i % 3 === 0 ? "wide" : ""}`} key={x.src}>
              <div className="exp-ph reveal">
                <Pic name={x.src} alt={x.t} sizes={i % 3 === 0 ? "(max-width: 1240px) 100vw, 1240px" : "(max-width: 760px) 100vw, 50vw"} />
              </div>
              <figcaption className="rise">
                <strong>{x.t}</strong>
                <span>{x.d}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="exp-note">{e.note}</p>
      </div>
    </section>
  );
}
