import { useEffect, useState } from "react";
import type { Lang } from "./copy/types";
import { site, CONTACT, mailto, waLink } from "./copy/site";
import { Logo } from "./Logo";
import big from "./img-big.json";

/* ---------- language: Portuguese for Brazil and Portugal, English elsewhere ---------- */

const PT_ZONES = /^(America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Araguaina|Maceio|Santarem|Noronha|Eirunepe)|Europe\/Lisbon|Atlantic\/(Madeira|Azores|Cape_Verde)|Africa\/(Luanda|Maputo|Bissau|Sao_Tome))$/;
const PT_COUNTRIES = ["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"];
const CHOICE_KEY = "aviva-lang";

const savedChoice = (): Lang | null => {
  try {
    const v = localStorage.getItem(CHOICE_KEY);
    return v === "pt" || v === "en" ? v : null;
  } catch {
    return null;
  }
};

/** First guess with no network call: the device's time zone, then the browser's language. */
const guessLang = (): Lang => {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone) return PT_ZONES.test(zone) ? "pt" : "en";
  } catch {
    /* ignore */
  }
  return (navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en";
};

/** Country of the connection from Cloudflare's trace endpoint ("loc=BR"), or null within 1.5 s. */
async function countryByNetwork(): Promise<string | null> {
  try {
    const saved = sessionStorage.getItem("aviva-country");
    if (saved) return saved;
  } catch {
    /* ignore */
  }
  const ask = async (url: string) => {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 1500);
    try {
      const txt = await (await fetch(url, { signal: ctl.signal, cache: "no-store" })).text();
      const m = /^loc=([A-Z]{2})$/m.exec(txt);
      if (!m) throw new Error("no country");
      return m[1];
    } finally {
      clearTimeout(timer);
    }
  };
  try {
    const cc = await Promise.any([ask("/cdn-cgi/trace"), ask("https://www.cloudflare.com/cdn-cgi/trace")]);
    try {
      sessionStorage.setItem("aviva-country", cc);
    } catch {
      /* ignore */
    }
    return cc;
  } catch {
    return null;
  }
}

/** The page language, its setter (remembered as the visitor's choice) and the document title/description. */
export function useLang(seo: (l: Lang) => { title: string; description: string }) {
  const [lang, setLang] = useState<Lang>(() => savedChoice() ?? guessLang());

  useEffect(() => {
    if (savedChoice()) return;
    let live = true;
    countryByNetwork().then((cc) => {
      if (live && cc) setLang(PT_COUNTRIES.includes(cc) ? "pt" : "en");
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    const s = seo(lang);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = s.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", s.description);
  }, [lang, seo]);

  const choose = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem(CHOICE_KEY, l);
    } catch {
      /* ignore */
    }
  };
  return [lang, choose] as const;
}

/* ---------- pages and links ---------- */

export type PageId = "home" | "quinta-da-baleia" | "ericeira" | "madeira" | "contato";
const HOME = import.meta.env.VITE_PREVIEW === "1" ? "inicio.html" : "index.html";
export const href = (p: PageId, hash = "") => (p === "home" ? `${HOME}${hash}` : `${p}.html${hash}`);

/* ---------- images ---------- */

export const img = (name: string, w: 800 | 1600 | 2400 | 3200 | 640 = 1600) => `img/${name}-${w}.webp`;
const BIG = big as Record<string, number>;

/* Every photo comes in 800, 1600 and 2400 px widths; `sizes` tells the browser how wide it is shown,
   so a phone loads the small file and a large retina screen the sharp one. */
export function Pic({ name, alt, className = "", eager = false, sizes = "100vw" }: { name: string; alt: string; className?: string; eager?: boolean; sizes?: string }) {
  return (
    <img
      className={className}
      src={img(name, 1600)}
      srcSet={`${img(name, 800)} 800w, ${img(name, 1600)} 1600w, ${img(name, 2400)} 2400w${BIG[name] ? `, ${img(name, 3200)} ${BIG[name]}w` : ""}`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

export const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ico">
    <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.6-.5-1-1.2-1.3-1.8-.1-.2 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.7-.2z" />
  </svg>
);
export const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ico">
    <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M3 6h18v12H3zM3 7l9 6 9-6" />
  </svg>
);

/* ---------- header and footer ---------- */

export function Header({ lang, choose, page }: { lang: Lang; choose: (l: Lang) => void; page: PageId }) {
  const t = site[lang].nav;
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Transparent over the opening image, solid once the page moves.
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const onHome = page === "home";
  const left: [string, string][] = [
    [onHome ? "#projetos" : href("home", "#projetos"), t.projects],
    [onHome ? "#investir" : href("home", "#investir"), t.invest],
  ];
  const right: [string, string][] = [
    [onHome ? "#equipe" : href("home", "#equipe"), t.team],
    [href("contato"), t.contact],
  ];
  const solid = scrolled || menu;

  return (
    <header className={`top ${menu ? "open" : ""} ${solid ? "solid" : ""}`}>
      <a href={onHome ? "#inicio" : href("home")} className="top-logo" aria-label="Aviva">
        <Logo tone={solid ? "cocoa" : "cream"} />
      </a>
      <nav className="top-nav" aria-label={lang === "pt" ? "Seções" : "Sections"}>
        {[...left, ...right].map(([h, label], i) => (
          <a key={h} href={h} onClick={() => setMenu(false)} className={i > 1 ? "nav-r" : ""} aria-current={h === href(page) ? "page" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <nav className="top-nav-r" aria-label={lang === "pt" ? "Mais seções" : "More sections"}>
        {right.map(([h, label]) => (
          <a key={h} href={h} aria-current={h === href(page) ? "page" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <div className="top-end">
        <div className="lang" role="group" aria-label={lang === "pt" ? "Idioma" : "Language"}>
          <button className={lang === "pt" ? "on" : ""} onClick={() => choose("pt")} aria-pressed={lang === "pt"}>
            PT
          </button>
          <span aria-hidden="true">/</span>
          <button className={lang === "en" ? "on" : ""} onClick={() => choose("en")} aria-pressed={lang === "en"}>
            EN
          </button>
        </div>
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export function Footer({ lang, projects }: { lang: Lang; projects: { slug: string; name: string }[] }) {
  const t = site[lang];
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <a href={href("home")} aria-label="Aviva">
          <Logo tone="cream" className="foot-logo" />
        </a>
        <div className="foot-col">
          <p className="foot-h">{t.foot.projects}</p>
          {projects.map((p) => (
            <a key={p.slug} href={href(p.slug as PageId)}>
              {p.name}
            </a>
          ))}
        </div>
        <div className="foot-col">
          <p className="foot-h">{t.nav.contact}</p>
          <a href={mailto(t.contact.subject)}>{CONTACT.email}</a>
          <a href={waLink(t.contact.wa)} target="_blank" rel="noopener noreferrer">
            WhatsApp {CONTACT.whatsappLabel}
          </a>
        </div>
        <div className="foot-end">
          <p>{t.foot.confidential}</p>
          <p>
            © {new Date().getFullYear()} {t.foot.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
