import { useCallback, useRef, type FormEvent } from "react";
import type { Lang } from "../copy/types";
import { site, CONTACT, mailto, waLink } from "../copy/site";
import { PROJECTS } from "../copy/projects";
import { useMotion } from "../motion";
import { Footer, Header, MailIcon, Pic, WaIcon, useLang } from "../ui";

/** "Let's build something that lasts": one composition, the form on frosted glass over the coast. */
export function Contact() {
  const seo = useCallback((l: Lang) => site[l].contact.seo, []);
  const [lang, choose] = useLang(seo);
  const t = site[lang].contact;
  const root = useRef<HTMLDivElement>(null);
  useMotion(root, lang);
  const projects = PROJECTS.map((p) => p[lang]);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `${t.name}: ${f.get("name") ?? ""}`,
      `${t.email}: ${f.get("email") ?? ""}`,
      `${t.profile}: ${f.get("profile") ?? ""}`,
      `${t.project}: ${f.get("project") ?? ""}`,
      "",
      `${f.get("message") ?? ""}`,
    ].join("\n");
    window.location.href = mailto(t.subject, body);
  };

  return (
    <div ref={root}>
      <Header lang={lang} choose={choose} page="contato" />
      <main>
        <section className="contact-page">
          <div className="cp-media">
            <Pic name="hero-supertubos" alt="" eager />
          </div>
          <div className="wrap cp-in">
            <div className="cp-copy">
              <h1 className="hero-rise">
                <span>{t.h1a}</span>
                <em>{t.h1b}</em>
              </h1>
              <p className="cp-lead hero-rise">{t.lead}</p>
              <p className="cp-or hero-rise">{t.or}</p>
              <div className="cp-direct hero-rise">
                <a href={mailto(t.subject)}>
                  <MailIcon />
                  {CONTACT.email}
                </a>
                <a href={waLink(t.wa)} target="_blank" rel="noopener noreferrer">
                  <WaIcon />
                  {CONTACT.whatsappLabel}
                </a>
              </div>
            </div>
            <form className="form cp-form glass-dark hero-rise" onSubmit={send}>
              <label>
                <span>{t.name}</span>
                <input id="c-name" name="name" autoComplete="name" required />
              </label>
              <label>
                <span>{t.email}</span>
                <input id="c-email" name="email" type="email" autoComplete="email" required />
              </label>
              <fieldset>
                <legend>{t.profile}</legend>
                <div className="chips">
                  {t.profiles.map((p, i) => (
                    <label className="chip" key={p}>
                      <input type="radio" name="profile" value={p} defaultChecked={i === 0} />
                      <span>{p}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>{t.project}</legend>
                <div className="chips">
                  {[t.projectAny, ...projects.map((p) => p.name)].map((p, i) => (
                    <label className="chip" key={p}>
                      <input type="radio" name="project" value={p} defaultChecked={i === 0} />
                      <span>{p}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label>
                <span>{t.message}</span>
                <textarea id="c-message" name="message" rows={4} />
              </label>
              <button className="link-line light" type="submit">
                {t.send}
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer lang={lang} projects={projects} />
    </div>
  );
}
