import { useEffect, useRef, useState } from "react";
import type { Lang } from "./copy/types";
import data from "./map-data.json";
import { href, type PageId } from "./ui";

type Pin = { id: PageId; at: number[]; name: string; place: string; side: "l" | "r" | "b" };

const T = {
  pt: {
    kicker: "Onde estamos",
    h2: "Três lugares, uma costa.",
    lead: "Todos os projetos estão a menos de uma hora de Lisboa, ou a um voo curto dela, na costa atlântica de Portugal.",
    main: "Portugal continental",
    mad: "Ilha da Madeira",
    madNote: "1 h 45 de voo de Lisboa · 1 000 km a sudoeste",
    open: "Ver projeto",
    km: (n: number) => `${n} km de Lisboa`,
  },
  en: {
    kicker: "Where we are",
    h2: "Three places, one coast.",
    lead: "Every project is within an hour of Lisbon, or a short flight from it, on Portugal's Atlantic coast.",
    main: "Mainland Portugal",
    mad: "Madeira Island",
    madNote: "1 h 45 flight from Lisbon · 1,000 km south-west",
    open: "View project",
    km: (n: number) => `${n} km from Lisbon`,
  },
};

/** The projects on a drawn map: Portugal's coast with Peniche and Ericeira, and Madeira on its own. */
export function PortugalMap({ lang, names }: { lang: Lang; names: Record<string, string> }) {
  const t = T[lang];
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState<PageId | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const m = data.main;
  const pins: Pin[] = [
    { id: "quinta-da-baleia", at: m.pts.peniche, name: names["quinta-da-baleia"], place: "Peniche · " + t.km(90), side: "l" },
    { id: "ericeira", at: m.pts.ericeira, name: names.ericeira, place: "Ericeira · " + t.km(45), side: "l" },
  ];
  const city = (at: number[], label: string) => (
    <g className="pm-city" transform={`translate(${at[0]} ${at[1]})`}>
      <circle r="3" />
      <text x="10" y={label === "Lisboa" ? 16 : 4}>{label}</text>
    </g>
  );
  const pin = (p: Pin, i: number) => (
    <a
      key={p.id}
      href={href(p.id)}
      className={`pm-pin ${hot === p.id ? "hot" : ""}`}
      style={{ transitionDelay: `${1.4 + i * 0.35}s` }}
      onMouseEnter={() => setHot(p.id)}
      onMouseLeave={() => setHot(null)}
      aria-label={`${p.name}, ${p.place}`}
    >
      <g transform={`translate(${p.at[0]} ${p.at[1]})`}>
      <circle className="pm-pulse" r="14" />
      <circle className="pm-dot" r="6" />
      <g className="pm-tag" transform={p.side === "l" ? "translate(-14 0)" : p.side === "b" ? "translate(0 34)" : "translate(14 0)"}>
        <text className="pm-name" textAnchor={p.side === "l" ? "end" : p.side === "b" ? "middle" : "start"} y="-2">{p.name}</text>
        <text className="pm-place" textAnchor={p.side === "l" ? "end" : p.side === "b" ? "middle" : "start"} y="15">{p.place}</text>
      </g>
      </g>
    </a>
  );

  return (
    <section className={`pmap ${on ? "on" : ""}`} ref={ref} aria-labelledby="pmap-h">
      <div className="wrap">
        <div className="split-head">
          <p className="kicker">{t.kicker}</p>
          <h2 className="display" id="pmap-h">{t.h2}</h2>
          <p className="lead">{t.lead}</p>
        </div>
        <div className="pm-grid">
          <figure className="pm-card pm-main">
            <svg viewBox={`-170 0 ${m.w + 170} ${m.h}`} role="img" aria-label={t.main}>
              <path className="pm-land" d={m.pt} pathLength={1} />
              {city(m.pts.porto, "Porto")}
              {city(m.pts.lisboa, "Lisboa")}
              {pins.map(pin)}
            </svg>
            <figcaption>{t.main}</figcaption>
          </figure>
          <div className="pm-side">
            <figure className="pm-card pm-mad">
              <svg viewBox={`0 0 ${data.mad.w} ${data.mad.h}`} role="img" aria-label={t.mad}>
                <path className="pm-land" d={data.mad.pt} pathLength={1} />
                {pin({ id: "madeira", at: data.mad.pts.funchal, name: names.madeira, place: "Funchal", side: "b" }, 2)}
              </svg>
              <figcaption>
                {t.mad}
                <span>{t.madNote}</span>
              </figcaption>
            </figure>
            <ul className="pm-list">
              {(["quinta-da-baleia", "ericeira", "madeira"] as PageId[]).map((id, i) => (
                <li key={id}>
                  <a href={href(id)} className={hot === id ? "hot" : ""} onMouseEnter={() => setHot(id)} onMouseLeave={() => setHot(null)}>
                    <span className="pm-n">0{i + 1}</span>
                    <span className="pm-l">{names[id]}</span>
                    <span className="pm-o">{t.open}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
