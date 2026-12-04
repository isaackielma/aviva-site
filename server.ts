// Aviva web server (Bun). The site is invitation-only: without a valid access cookie every page request
// gets the gate, and none of the site's files (pages, scripts, images, video) are served.
//
// Configuration (Railway variables):
//   INVITE_CODES    who may enter, as "Name:CODE" pairs separated by commas, e.g. "Cal clients:MAR-24,Fund X:ATL-7Q"
//                   Removing a pair revokes that code at once, including for anyone already inside.
//   SESSION_SECRET  a long random string that signs the access cookie (rotate it to sign everyone out)
//   ACCESS_DAYS     how long a code keeps a browser signed in (default 30)
//   PORT            set by Railway
import { createHmac, timingSafeEqual } from "node:crypto";
import { join, normalize } from "node:path";

const SITE = join(import.meta.dir, "dist");
const GATE = join(import.meta.dir, "dist-gate");
const SECRET = process.env.SESSION_SECRET || "";
const DAYS = Number(process.env.ACCESS_DAYS || 30);
const COOKIE = "aviva_access";

if (SECRET.length < 32) console.warn("SESSION_SECRET is missing or short: set a random string of 32+ characters.");

/** Invite codes, read on every check so a change in Railway applies after the redeploy it triggers. */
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

const sign = (s: string) => createHmac("sha256", SECRET).update(s).digest("base64url");
const same = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

/** The guest name inside a valid, unexpired cookie whose code still exists; otherwise null. */
function guest(req: Request): string | null {
  if (SECRET.length < 32) return null;
  const raw = (req.headers.get("cookie") || "").split(/;\s*/).find((c) => c.startsWith(COOKIE + "="));
  if (!raw) return null;
  const [name64, exp, sig] = raw.slice(COOKIE.length + 1).split(".");
  if (!name64 || !exp || !sig || !same(sig, sign(`${name64}.${exp}`))) return null;
  if (Number(exp) < Date.now() / 1000) return null;
  const name = Buffer.from(name64, "base64url").toString();
  return [...invites().values()].includes(name) ? name : null;
}

/* ---------- attempt limit: 8 tries per address per 15 minutes ---------- */
const tries = new Map<string, { n: number; until: number }>();
const ipOf = (req: Request, server: { requestIP(r: Request): { address: string } | null }) =>
  req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || server.requestIP(req)?.address || "?";
function limited(ip: string) {
  const now = Date.now();
  const t = tries.get(ip);
  if (!t || t.until < now) {
    tries.set(ip, { n: 1, until: now + 15 * 60_000 });
    return false;
  }
  t.n += 1;
  return t.n > 8;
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

const server = Bun.serve({
  port: Number(process.env.PORT || 8080),
  async fetch(req, srv) {
    const url = new URL(req.url);
    const path = url.pathname;

    if (path === "/robots.txt") return withHeaders(new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain" } }));

    // Enter with a code.
    if (path === "/gate/enter" && req.method === "POST") {
      const ip = ipOf(req, srv);
      if (limited(ip)) return withHeaders(Response.json({ ok: false }, { status: 429 }));
      let code = "";
      try {
        code = String(((await req.json()) as { code?: string }).code || "").trim().toUpperCase().slice(0, 64);
      } catch {
        /* bad body */
      }
      const name = code ? invites().get(code) : undefined;
      if (!name || SECRET.length < 32) {
        console.log(`gate: refused code from ${ip}`);
        return withHeaders(Response.json({ ok: false }, { status: 401 }));
      }
      tries.delete(ip);
      const exp = Math.floor(Date.now() / 1000) + DAYS * 86400;
      const name64 = Buffer.from(name).toString("base64url");
      const value = `${name64}.${exp}.${sign(`${name64}.${exp}`)}`;
      console.log(`gate: access granted to "${name}" from ${ip}`);
      return withHeaders(Response.json({ ok: true }), {
        "Set-Cookie": `${COOKIE}=${value}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
        "Cache-Control": "no-store",
      });
    }

    // Sign out.
    if (path === "/sair" || path === "/logout") {
      return withHeaders(new Response(null, { status: 302, headers: { Location: "/" } }), {
        "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
      });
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
    const cache = path.startsWith("/assets/")
      ? "private, max-age=31536000, immutable"
      : /^\/(img|media)\//.test(path)
        ? "private, max-age=2592000"
        : "private, no-cache";
    return withHeaders(new Response(f), { "Cache-Control": cache });
  },
});

console.log(`aviva: listening on ${server.port}; ${invites().size} invite code(s) configured`);
