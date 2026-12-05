// Aviva web server (Bun). The site is invitation-only: without a valid access cookie every page request
// gets the gate, and none of the site's files (pages, scripts, images, video) are served.
//
// Two ways in:
//   1. A code: a shared invite code (INVITE_CODES) or a guest's personal code from an earlier request.
//   2. A request: name, email, phone, who referred them and acceptance of the confidentiality terms.
//      The guest enters at once, gets a personal code by email, and the request is saved for the team.
//
// Configuration (Railway variables):
//   INVITE_CODES    shared codes as "Name:CODE" pairs separated by commas. Removing one revokes it at once.
//   SESSION_SECRET  a long random string that signs the access cookie (rotate it to sign everyone out)
//   ACCESS_DAYS     how long a browser stays signed in (default 30)
//   ADMIN_PASSWORD  password for the team's list at /admin (user name: aviva). The list is off until set.
//   DATA_DIR        where the database lives; point it at a Railway volume (default ./data)
//   GMAIL_APP_PASSWORD  enables email from avivaincorporadora@gmail.com (personal code to the guest, alert to the team)
//   GMAIL_USER      the Gmail account that sends, default avivaincorporadora@gmail.com
//   RESEND_API_KEY  alternative email service, used only when no Gmail app password is set
//   MAIL_FROM       sender, default "Aviva <convite@avivahousing.com>"
//   ALERT_EMAIL     who is told about each new request, default avivaincorporadora@gmail.com
//   PUBLIC_URL      default https://avivahousing.com
//   PORT            set by Railway
import { Database } from "bun:sqlite";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { join, normalize } from "node:path";
import nodemailer from "nodemailer";

const SITE = join(import.meta.dir, "dist");
const GATE = join(import.meta.dir, "dist-gate");
const SECRET = process.env.SESSION_SECRET || "";
const DAYS = Number(process.env.ACCESS_DAYS || 30);
const COOKIE = "aviva_access";
const ADMIN = process.env.ADMIN_PASSWORD || "";
const PUBLIC_URL = (process.env.PUBLIC_URL || "https://avivahousing.com").replace(/\/$/, "");
const GMAIL_USER = process.env.GMAIL_USER || "avivaincorporadora@gmail.com";
const GMAIL_PASS = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s/g, "");
const gmailOn = GMAIL_PASS.length === 16; // Google app passwords are 16 letters; anything else (like the placeholder) means "not set"
const MAIL_FROM = process.env.MAIL_FROM || (gmailOn ? `Aviva <${GMAIL_USER}>` : "Aviva <convite@avivahousing.com>");
const smtp = gmailOn
  ? nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: GMAIL_USER, pass: GMAIL_PASS }, connectionTimeout: 10_000 })
  : null;
const ALERT_EMAIL = process.env.ALERT_EMAIL || "avivaincorporadora@gmail.com";

if (SECRET.length < 32) console.warn("SESSION_SECRET is missing or short: set a random string of 32+ characters.");

/* ---------- database ---------- */
const DATA_DIR = process.env.DATA_DIR || join(import.meta.dir, "data");
mkdirSync(DATA_DIR, { recursive: true });
const db = new Database(join(DATA_DIR, "aviva.db"), { create: true });
db.exec("PRAGMA journal_mode = WAL;");
db.exec(`CREATE TABLE IF NOT EXISTS guests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  referral TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  nda_at TEXT NOT NULL,
  lang TEXT,
  ip TEXT,
  country TEXT,
  user_agent TEXT,
  visits INTEGER NOT NULL DEFAULT 0,
  last_seen TEXT,
  revoked INTEGER NOT NULL DEFAULT 0
)`);
type Guest = {
  id: number; created_at: string; name: string; email: string; phone: string; referral: string; code: string;
  nda_at: string; lang: string; ip: string; country: string; visits: number; last_seen: string | null; revoked: number;
};
const q = {
  byEmail: db.query<Guest, [string]>("SELECT * FROM guests WHERE email = ? ORDER BY id DESC LIMIT 1"),
  byCode: db.query<Guest, [string]>("SELECT * FROM guests WHERE code = ? AND revoked = 0"),
  anyCode: db.query<Guest, [string]>("SELECT * FROM guests WHERE code = ?"),
  byId: db.query<Guest, [number]>("SELECT * FROM guests WHERE id = ?"),
  all: db.query<Guest, []>("SELECT * FROM guests ORDER BY id DESC"),
  insert: db.query(
    "INSERT INTO guests (created_at, name, email, phone, referral, code, nda_at, lang, ip, country, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  ),
  update: db.query("UPDATE guests SET name = ?, phone = ?, referral = ?, nda_at = ? WHERE id = ?"),
  visit: db.query("UPDATE guests SET visits = visits + 1, last_seen = ? WHERE id = ?"),
  revoke: db.query("UPDATE guests SET revoked = ? WHERE id = ?"),
};
const now = () => new Date().toISOString();
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newCode = () => {
  for (;;) {
    let c = "AV-";
    for (let i = 0; i < 6; i++) c += ALPHA[randomInt(ALPHA.length)];
    if (!q.anyCode.get(c)) return c;
  }
};

/** Shared invite codes, read on every check so a change in Railway applies after the redeploy it triggers. */
function invites(): Map<string, string> {
  const m = new Map<string, string>();
  for (const pair of (process.env.INVITE_CODES || "").split(",")) {
    const i = pair.lastIndexOf(":");
    if (i < 1) continue;
    const name = pair.slice(0, i).trim();
    const code = pair.slice(i + 1).trim().toUpperCase();
    if (name && code) m.set(code, name);
  }
  return m;
}

/* ---------- the access cookie ---------- */
const sign = (s: string) => createHmac("sha256", SECRET).update(s).digest("base64url");
const same = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};
const cookieFor = (who: string) => {
  const exp = Math.floor(Date.now() / 1000) + DAYS * 86400;
  const w = Buffer.from(who).toString("base64url");
  return `${COOKIE}=${w}.${exp}.${sign(`${w}.${exp}`)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`;
};

/** Who holds a valid, unexpired cookie whose code or guest record still stands: "code:Name", "guest:12", or null. */
function guest(req: Request): string | null {
  if (SECRET.length < 32) return null;
  const raw = (req.headers.get("cookie") || "").split(/;\s*/).find((c) => c.startsWith(COOKIE + "="));
  if (!raw) return null;
  const [w, exp, sig] = raw.slice(COOKIE.length + 1).split(".");
  if (!w || !exp || !sig || !same(sig, sign(`${w}.${exp}`))) return null;
  if (Number(exp) < Date.now() / 1000) return null;
  const who = Buffer.from(w, "base64url").toString();
  if (who.startsWith("guest:")) {
    const g = q.byId.get(Number(who.slice(6)));
    return g && !g.revoked ? who : null;
  }
  const name = who.startsWith("code:") ? who.slice(5) : who; // older cookies hold the bare name
  return [...invites().values()].includes(name) ? `code:${name}` : null;
}

/* ---------- attempt limits ---------- */
const tries = new Map<string, { n: number; until: number }>();
const ipOf = (req: Request, server: { requestIP(r: Request): { address: string } | null }) =>
  req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || server.requestIP(req)?.address || "?";
function limited(key: string, max = 8) {
  const t = tries.get(key), at = Date.now();
  if (!t || t.until < at) {
    tries.set(key, { n: 1, until: at + 15 * 60_000 });
    return false;
  }
  t.n += 1;
  return t.n > max;
}

/* ---------- email (Resend) ---------- */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
async function mail(to: string, subject: string, html: string, replyTo?: string) {
  if (smtp) {
    try {
      await smtp.sendMail({ from: MAIL_FROM, to, subject, html, replyTo: replyTo || ALERT_EMAIL });
      return true;
    } catch (e) {
      console.warn("mail (gmail): failed", String(e).slice(0, 200));
      return false;
    }
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: MAIL_FROM, to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : { reply_to: ALERT_EMAIL }) }),
    });
    if (!r.ok) console.warn(`mail: ${r.status} ${(await r.text()).slice(0, 200)}`);
    return r.ok;
  } catch (e) {
    console.warn("mail: failed", String(e));
    return false;
  }
}
const frame = (body: string) =>
  `<div style="background:#16120f;padding:40px 16px;font-family:Georgia,serif"><div style="max-width:520px;margin:0 auto;background:#f3ede4;color:#1f1a17;padding:40px 36px">` +
  `<p style="font-family:Arial,sans-serif;font-size:12px;letter-spacing:6px;color:#c77628;margin:0 0 28px">AVIVA</p>${body}` +
  `<p style="font-family:Arial,sans-serif;font-size:11px;color:#8a7f75;margin:36px 0 0;line-height:1.6">Conteúdo confidencial. Este acesso é pessoal e intransferível.<br/>Confidential content. This access is personal and not transferable.</p></div></div>`;
function welcomeMail(g: { name: string; code: string; lang: string }) {
  const pt = g.lang !== "en";
  const first = esc(g.name.split(" ")[0]);
  const link = `<a href="${PUBLIC_URL}" style="color:#1f1a17">${PUBLIC_URL.replace("https://", "")}</a>`;
  const code = `<p style="font-family:Arial,sans-serif;font-size:24px;letter-spacing:6px;margin:24px 0">${g.code}</p>`;
  const p = (t: string) => `<p style="font-size:16px;line-height:1.7;margin:0 0 14px">${t}</p>`;
  const body = pt
    ? `<p style="font-size:26px;line-height:1.25;margin:0 0 18px">Bem-vindo, ${first}.</p>${p("Seu acesso à Aviva está ativo. Guarde o seu código pessoal para entrar de outro dispositivo:")}${code}${p(link)}${p("Para falar com a equipe, basta responder a este email.")}`
    : `<p style="font-size:26px;line-height:1.25;margin:0 0 18px">Welcome, ${first}.</p>${p("Your access to Aviva is active. Keep your personal code to sign in from another device:")}${code}${p(link)}${p("To speak with the team, simply reply to this email.")}`;
  return { subject: pt ? "Seu acesso à Aviva" : "Your access to Aviva", html: frame(body) };
}
function alertMail(g: { name: string; email: string; phone: string; referral: string; country: string; returning: boolean }) {
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#8a7f75;font-family:Arial,sans-serif;font-size:13px">${k}</td><td style="padding:6px 0;font-size:16px">${esc(v || "—")}</td></tr>`;
  return {
    subject: `${g.returning ? "Acesso novamente" : "Novo convidado"}: ${g.name} (indicação: ${g.referral})`,
    html: frame(
      `<p style="font-size:22px;margin:0 0 18px">${g.returning ? "Um convidado já cadastrado pediu acesso de novo." : "Um novo convidado entrou no site."}</p><table>${row("Nome", g.name)}${row("Email", g.email)}${row("Telefone", g.phone)}${row("Indicação", g.referral)}${row("País", g.country)}</table><p style="font-size:15px;margin-top:24px"><a href="${PUBLIC_URL}/admin" style="color:#1f1a17">Ver todos os convidados</a></p>`,
    ),
  };
}

/* ---------- headers ---------- */
const SECURITY: Record<string, string> = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; media-src 'self'; connect-src 'self' https://www.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};
const withHeaders = (res: Response, extra: Record<string, string> = {}) => {
  for (const [k, v] of Object.entries({ ...SECURITY, ...extra })) res.headers.set(k, v);
  return res;
};
const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  withHeaders(Response.json(body, { status }), { "Cache-Control": "no-store", ...extra });
const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);

/** A file under `root`, refusing any path that climbs out of it. */
async function file(root: string, path: string) {
  const p = normalize(join(root, decodeURIComponent(path)));
  if (!p.startsWith(root)) return null;
  const f = Bun.file(p);
  return (await f.exists()) && !p.endsWith("/") ? f : null;
}

/** Site file for a URL path: "/" -> index.html, "/ericeira" -> ericeira.html. */
async function sitePage(path: string) {
  if (path === "/" || path === "") return file(SITE, "index.html");
  return (await file(SITE, path)) || (!/\.[a-z0-9]+$/i.test(path) ? file(SITE, `${path.replace(/\/$/, "")}.html`) : null);
}

/** The gate page, with a base so its relative files load from /gate/ whatever URL it answers. */
let gateHtml = "";
async function gatePage() {
  if (!gateHtml) gateHtml = (await Bun.file(join(GATE, "index.html")).text()).replace("<head>", '<head>\n    <base href="/gate/" />');
  return withHeaders(new Response(gateHtml, { headers: { "Content-Type": "text/html; charset=utf-8" } }), { "Cache-Control": "no-store" });
}

/* ---------- the team's list ---------- */
function adminAuth(req: Request) {
  if (ADMIN.length < 10) return false;
  const h = req.headers.get("authorization") || "";
  if (!h.startsWith("Basic ")) return false;
  const [u, ...p] = Buffer.from(h.slice(6), "base64").toString().split(":");
  return u === "aviva" && same(p.join(":"), ADMIN);
}
const askAuth = () =>
  withHeaders(new Response("Acesso restrito.", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Aviva", charset="UTF-8"' } }), { "Cache-Control": "no-store" });
const fmt = (iso: string | null) => (iso ? new Date(iso).toLocaleString("pt-BR", { timeZone: "Europe/Lisbon", dateStyle: "short", timeStyle: "short" }) : "—");
function adminPage() {
  const rows = q.all.all();
  const tr = rows
    .map(
      (g) =>
        `<tr class="${g.revoked ? "off" : ""}"><td>${fmt(g.created_at)}</td><td>${esc(g.name)}</td><td><a href="mailto:${esc(g.email)}">${esc(g.email)}</a></td><td><a href="https://wa.me/${esc(g.phone.replace(/\D/g, ""))}">${esc(g.phone)}</a></td><td>${esc(g.referral)}</td><td>${esc(g.country || "")}</td><td class="n">${g.visits}</td><td>${fmt(g.last_seen)}</td><td><code>${g.code}</code></td><td><form method="post" action="/admin/revoke"><input type="hidden" name="id" value="${g.id}"/><input type="hidden" name="to" value="${g.revoked ? 0 : 1}"/><button>${g.revoked ? "Reativar" : "Revogar"}</button></form></td></tr>`,
    )
    .join("");
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="robots" content="noindex"/><title>Aviva · Convidados</title>
<style>body{margin:0;background:#f6f2ec;color:#1f1a17;font:15px/1.5 system-ui,sans-serif}main{padding:32px 24px;max-width:1400px;margin:0 auto}h1{font:300 34px Georgia,serif;margin:0 0 6px}p.s{color:#8a7f75;margin:0 0 24px}a{color:inherit}.bar{display:flex;gap:18px;align-items:center;margin-bottom:18px}.bar a{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.wrap{overflow-x:auto;background:#fff;border:1px solid #e4dccf}table{border-collapse:collapse;width:100%;min-width:1100px}th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #efe9e0;vertical-align:top}th{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#8a7f75;font-weight:500;background:#faf8f4}td.n{text-align:right}tr.off td{color:#b5aca3;text-decoration:line-through}tr.off td:last-child{text-decoration:none}code{font-size:13px}button{font:inherit;font-size:12px;background:none;border:1px solid #c9bfb3;padding:4px 10px;cursor:pointer}</style></head>
<body><main><h1>Convidados</h1><p class="s">${rows.length} pedido(s) de acesso. Horários de Lisboa.</p><div class="bar"><a href="/admin/convidados.csv">Baixar CSV</a><a href="/">Ir para o site</a></div><div class="wrap"><table><thead><tr><th>Data</th><th>Nome</th><th>Email</th><th>Telefone</th><th>Indicação</th><th>País</th><th>Visitas</th><th>Última visita</th><th>Código</th><th></th></tr></thead><tbody>${tr || '<tr><td colspan="10">Ainda não há pedidos.</td></tr>'}</tbody></table></div></main></body></html>`;
}
function adminCsv() {
  const cell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const head = ["data", "nome", "email", "telefone", "indicacao", "pais", "idioma", "visitas", "ultima_visita", "codigo", "termos_aceitos", "revogado"];
  const lines = q.all
    .all()
    .map((g) => [g.created_at, g.name, g.email, g.phone, g.referral, g.country, g.lang, g.visits, g.last_seen, g.code, g.nda_at, g.revoked ? "sim" : "não"].map(cell).join(","));
  return "﻿" + [head.join(","), ...lines].join("\r\n");
}

/* ---------- server ---------- */
const server = Bun.serve({
  port: Number(process.env.PORT || 8080),
  async fetch(req, srv) {
    const url = new URL(req.url);
    const path = url.pathname;

    if (path === "/robots.txt") return withHeaders(new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain" } }));

    // Enter with a shared invite code or a personal code.
    if (path === "/gate/enter" && req.method === "POST") {
      const ip = ipOf(req, srv);
      if (limited(ip)) return json({ ok: false }, 429);
      let code = "";
      try {
        code = clean(((await req.json()) as { code?: string }).code, 64).toUpperCase();
      } catch {
        /* bad body */
      }
      if (SECRET.length < 32 || !code) return json({ ok: false }, 401);
      const shared = invites().get(code);
      const personal = shared ? null : q.byCode.get(code);
      if (!shared && !personal) {
        console.log(`gate: refused code from ${ip}`);
        return json({ ok: false }, 401);
      }
      tries.delete(ip);
      console.log(`gate: access granted to "${shared ?? personal!.name}" from ${ip}`);
      return json({ ok: true }, 200, { "Set-Cookie": cookieFor(shared ? `code:${shared}` : `guest:${personal!.id}`) });
    }

    // Request access: save the guest, let them in, email their personal code and tell the team.
    if (path === "/gate/request" && req.method === "POST") {
      const ip = ipOf(req, srv);
      if (limited(`req:${ip}`, 6)) return json({ ok: false, error: "slow" }, 429);
      let b: Record<string, unknown> = {};
      try {
        b = (await req.json()) as Record<string, unknown>;
      } catch {
        /* bad body */
      }
      if (b.website) return json({ ok: true }); // honeypot field: only bots fill it
      const name = clean(b.name, 120), email = clean(b.email, 160).toLowerCase(), phone = clean(b.phone, 40), referral = clean(b.referral, 160);
      const lang = b.lang === "en" ? "en" : "pt";
      const bad: string[] = [];
      if (name.length < 2) bad.push("name");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) bad.push("email");
      if (phone.replace(/\D/g, "").length < 8) bad.push("phone");
      if (referral.length < 2) bad.push("referral");
      if (b.nda !== true) bad.push("nda");
      if (bad.length || SECRET.length < 32) return json({ ok: false, error: "fields", fields: bad }, 400);

      const prior = q.byEmail.get(email);
      if (prior?.revoked) return json({ ok: false, error: "closed" }, 403);
      const country = req.headers.get("cf-ipcountry") || "";
      let g: Guest;
      if (prior) {
        q.update.run(name, phone, referral, now(), prior.id);
        g = q.byId.get(prior.id)!;
      } else {
        const code = newCode();
        q.insert.run(now(), name, email, phone, referral, code, now(), lang, ip, country, clean(req.headers.get("user-agent"), 300));
        g = q.anyCode.get(code)!;
      }
      console.log(`gate: ${prior ? "returning" : "new"} guest #${g.id} (referred by ${referral}) from ${ip}`);
      const w = welcomeMail({ name, code: g.code, lang });
      const a = alertMail({ name, email, phone, referral, country, returning: !!prior });
      const [sent] = await Promise.all([mail(email, w.subject, w.html), mail(ALERT_EMAIL, a.subject, a.html, email)]);
      return json({ ok: true, emailed: sent }, 200, { "Set-Cookie": cookieFor(`guest:${g.id}`) });
    }

    // Sign out.
    if (path === "/sair" || path === "/logout") {
      return withHeaders(new Response(null, { status: 302, headers: { Location: "/" } }), {
        "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
      });
    }

    // The team's list of guests.
    if (path === "/admin" || path.startsWith("/admin/")) {
      if (!adminAuth(req)) return askAuth();
      const nocache = { "Cache-Control": "no-store" };
      if (path === "/admin/convidados.csv")
        return withHeaders(
          new Response(adminCsv(), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="aviva-convidados-${now().slice(0, 10)}.csv"` } }),
          nocache,
        );
      if (path === "/admin/revoke" && req.method === "POST") {
        const origin = req.headers.get("origin");
        if (!origin || new URL(origin).host !== url.host) return withHeaders(new Response("Origem inválida.", { status: 403 }));
        const f = await req.formData();
        q.revoke.run(f.get("to") === "1" ? 1 : 0, Number(f.get("id")));
        return withHeaders(new Response(null, { status: 303, headers: { Location: "/admin" } }), nocache);
      }
      return withHeaders(new Response(adminPage(), { headers: { "Content-Type": "text/html; charset=utf-8" } }), nocache);
    }

    // The gate's own files are public: they hold no site content.
    if (path.startsWith("/gate/")) {
      const f = await file(GATE, path.slice("/gate/".length));
      if (f) return withHeaders(new Response(f), { "Cache-Control": path.includes("/assets/") ? "public, max-age=31536000, immutable" : "public, max-age=86400" });
      return gatePage();
    }

    const who = guest(req);
    if (!who) {
      // Pages answer with the gate; everything else stays invisible.
      return /\.[a-z0-9]+$/i.test(path) && !path.endsWith(".html") ? withHeaders(new Response("Not found", { status: 404 })) : gatePage();
    }

    const f = await sitePage(path);
    if (!f) return withHeaders(new Response(null, { status: 302, headers: { Location: "/" } }));
    if (who.startsWith("guest:") && (f.name || "").endsWith(".html")) q.visit.run(now(), Number(who.slice(6)));
    const cache = path.startsWith("/assets/")
      ? "private, max-age=31536000, immutable"
      : /^\/(img|media)\//.test(path)
        ? "private, max-age=2592000"
        : "private, no-cache";
    return withHeaders(new Response(f), { "Cache-Control": cache });
  },
});

console.log(
  `aviva: listening on ${server.port}; ${invites().size} shared code(s); ${q.all.all().length} guest(s); email ${gmailOn ? "gmail" : process.env.RESEND_API_KEY ? "resend" : "off"}; admin ${ADMIN.length >= 10 ? "on" : "off"}`,
);
