import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "./gate.css";

// The public front door. It holds no site content: the server only serves the site to a browser that
// has sent a valid invite code here (POST /gate/enter) and received the signed access cookie.

type Lang = "pt" | "en";
const T: Record<Lang, Record<string, string>> = {
  pt: {
    title: "Acesso por convite.",
    lead: "Este espaço é reservado a convidados. Digite seu código de convite para entrar.",
    label: "Código de convite",
    enter: "Entrar",
    ask: "Não tem um código? Solicite a",
    wrong: "Código não reconhecido. Verifique e tente de novo.",
    slow: "Muitas tentativas. Aguarde alguns minutos e tente de novo.",
    empty: "Digite o seu código.",
    fail: "Não foi possível verificar agora. Tente de novo em instantes.",
  },
  en: {
    title: "By invitation only.",
    lead: "This space is reserved for invited guests. Enter your invitation code to continue.",
    label: "Invitation code",
    enter: "Enter",
    ask: "No code? Request one from",
    wrong: "Code not recognised. Please check it and try again.",
    slow: "Too many attempts. Please wait a few minutes and try again.",
    empty: "Please enter your code.",
    fail: "We could not check it just now. Please try again shortly.",
  },
};

const PREVIEW = import.meta.env.VITE_PREVIEW === "1";
const RAYS: [number, number, number, number][] = [
  [185, 470, 4, 463], [208, 445, 20, 378], [217, 380, 60, 293], [271, 316, 129, 190], [316, 272, 209, 107],
  [377, 238, 300, 42], [441, 203, 385, 8], [517, 183, 520, 6], [592, 203, 650, 20], [657, 240, 736, 64],
  [720, 275, 826, 133], [760, 320, 886, 209], [812, 385, 953, 325], [818, 453, 988, 405], [843, 481, 1015, 476],
];

const $ = <E extends Element>(s: string) => document.querySelector(s) as E;
const rays = $<SVGGElement>(".g-rays");
RAYS.forEach(([x1, y1, x2, y2], i) => {
  const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
  Object.entries({ x1, y1, x2, y2 }).forEach(([k, v]) => l.setAttribute(k, String(v)));
  l.setAttribute("pathLength", "1");
  l.style.setProperty("--d", `${Math.abs(i - 7) * 70}ms`);
  rays.appendChild(l);
});

let lang: Lang = (() => {
  try {
    const v = localStorage.getItem("aviva-lang");
    if (v === "pt" || v === "en") return v;
  } catch {
    /* ignore */
  }
  try {
    const z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (/^(America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Araguaina|Maceio|Santarem|Noronha|Eirunepe)|Europe\/Lisbon|Atlantic\/(Madeira|Azores))$/.test(z)) return "pt";
  } catch {
    /* ignore */
  }
  return (navigator.language || "").toLowerCase().startsWith("pt") ? "pt" : "en";
})();

const msg = $<HTMLParagraphElement>(".g-msg");
const apply = () => {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => (el.textContent = T[lang][el.dataset.t!]));
  document.querySelectorAll<HTMLButtonElement>("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  msg.textContent = "";
};
document.querySelectorAll<HTMLButtonElement>("[data-lang]").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.lang as Lang;
    try {
      localStorage.setItem("aviva-lang", lang);
    } catch {
      /* ignore */
    }
    apply();
  }),
);
apply();

// The film: lighter file on phones; the still frame stays for reduced motion or refused autoplay.
const film = $<HTMLVideoElement>(".g-film");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const vw = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
  film.src = vw <= 900 ? "media/aviva-720.mp4" : vw <= 2000 ? "media/aviva-1080.mp4" : "media/aviva-1440.mp4";
  film.play().catch(() => {});
}
requestAnimationFrame(() => document.body.classList.add("ready"));

const form = $<HTMLFormElement>(".g-form");
const input = $<HTMLInputElement>("#code");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const code = input.value.trim();
  if (!code) {
    msg.textContent = T[lang].empty;
    input.focus();
    return;
  }
  form.classList.add("busy");
  msg.textContent = "";
  try {
    if (PREVIEW) {
      // Preview build only (no server): any code opens the site so the pages can be reviewed.
      location.href = "inicio.html";
      return;
    }
    const r = await fetch("/gate/enter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
      credentials: "same-origin",
    });
    if (r.ok) {
      document.body.classList.add("leaving");
      setTimeout(() => location.replace("/"), 700);
      return;
    }
    msg.textContent = r.status === 429 ? T[lang].slow : T[lang].wrong;
    form.classList.remove("busy");
    input.select();
  } catch {
    msg.textContent = T[lang].fail;
    form.classList.remove("busy");
  }
});
input.focus({ preventScroll: true });
