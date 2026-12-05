import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "./gate.css";
import { filmSrc } from "./film";

// The public front door. It holds no site content: the server only serves the site to a browser that
// has sent a valid invite code here (POST /gate/enter) and received the signed access cookie.

type Lang = "pt" | "en";
const T: Record<Lang, Record<string, string>> = {
  pt: {
    title: "Acesso por convite.",
    lead: "Um espaço reservado a investidores convidados. Entre com o seu código, ou solicite o seu acesso em um minuto.",
    label: "Código de convite",
    enter: "Entrar",
    ask: "Sem código? Identifique-se e entre agora.",
    or: "ou",
    askBtn: "Solicitar acesso",
    titleReq: "Solicitar acesso.",
    leadReq: "Para preservar a confidencialidade dos nossos sócios e projetos, o acesso é pessoal. Identifique-se para entrar; você receberá o seu código por email.",
    fName: "Nome completo",
    fEmail: "Email",
    fPhone: "Telefone / WhatsApp",
    fRef: "Quem te indicou?",
    nda1: "Li e concordo com os",
    nda2: "termos de confidencialidade (NDA)",
    reqBtn: "Solicitar acesso",
    back: "Já tenho um código",
    missing: "Preencha todos os campos.",
    badEmail: "Verifique o seu email.",
    badPhone: "Verifique o seu telefone, com o código do país.",
    needNda: "Para entrar, é preciso aceitar os termos de confidencialidade.",
    closed: "Este acesso foi encerrado. Fale com a equipe em avivaincorporadora@gmail.com.",
    welcome: "Bem-vindo, {name}.",
    done: "O seu código pessoal foi enviado para {email}. Abrindo o site…",
    doneNoMail: "Abrindo o site…",
    tTitle: "Termos de confidencialidade",
    tOk: "Entendi",
    wrong: "Código não reconhecido. Verifique e tente de novo.",
    slow: "Muitas tentativas. Aguarde alguns minutos e tente de novo.",
    empty: "Digite o seu código.",
    fail: "Não foi possível verificar agora. Tente de novo em instantes.",
  },
  en: {
    title: "By invitation only.",
    lead: "A space reserved for invited investors. Enter your code, or request your access in a minute.",
    label: "Invitation code",
    enter: "Enter",
    ask: "No code? Tell us who you are and enter now.",
    or: "or",
    askBtn: "Request access",
    titleReq: "Request access.",
    leadReq: "To protect the confidentiality of our partners and projects, access is personal. Tell us who you are to enter; your code will be sent by email.",
    fName: "Full name",
    fEmail: "Email",
    fPhone: "Phone / WhatsApp",
    fRef: "Who referred you?",
    nda1: "I have read and agree to the",
    nda2: "confidentiality terms (NDA)",
    reqBtn: "Request access",
    back: "I already have a code",
    missing: "Please fill in every field.",
    badEmail: "Please check your email.",
    badPhone: "Please check your phone number, with the country code.",
    needNda: "To enter, please accept the confidentiality terms.",
    closed: "This access has been closed. Please contact the team at avivaincorporadora@gmail.com.",
    welcome: "Welcome, {name}.",
    done: "Your personal code has been sent to {email}. Opening the site…",
    doneNoMail: "Opening the site…",
    tTitle: "Confidentiality terms",
    tOk: "I understand",
    wrong: "Code not recognised. Please check it and try again.",
    slow: "Too many attempts. Please wait a few minutes and try again.",
    empty: "Please enter your code.",
    fail: "We could not check it just now. Please try again shortly.",
  },
};


const TERMS: Record<Lang, string[]> = {
  pt: [
    "Ao solicitar acesso, você declara que as informações fornecidas são verdadeiras e que o acesso é pessoal e intransferível.",
    "Todo o conteúdo deste site (projetos, imagens, números, estudos e documentos) é confidencial e de propriedade da Aviva. Ele é disponibilizado exclusivamente para que você avalie uma possível participação nos projetos.",
    "Você se compromete a não copiar, reproduzir, fotografar, gravar ou compartilhar este conteúdo, nem o seu código de acesso, com terceiros, sem autorização prévia e por escrito da Aviva. Indicações de novos interessados devem ser feitas pelo próprio site, para que cada pessoa solicite o seu acesso.",
    "As informações apresentadas têm caráter informativo e preliminar. Não constituem oferta pública de valores mobiliários nem garantia de rentabilidade; valores e projeções podem mudar.",
    "A Aviva guarda o seu nome, email, telefone, a indicação e o registro de acesso para gerir os convites e entrar em contato sobre os projetos. Os seus dados não são vendidos nem cedidos a terceiros. Você pode pedir a correção ou a exclusão dos seus dados a qualquer momento em avivaincorporadora@gmail.com.",
    "Este compromisso de confidencialidade vale por três anos a partir do seu último acesso.",
  ],
  en: [
    "By requesting access, you confirm that the information you provide is true and that this access is personal and not transferable.",
    "All content on this site (projects, images, figures, studies and documents) is confidential and belongs to Aviva. It is made available solely so that you can assess a possible participation in the projects.",
    "You agree not to copy, reproduce, photograph, record or share this content, or your access code, with third parties without Aviva's prior written consent. New interested parties should be referred through this site, so that each person requests their own access.",
    "The information shown is preliminary and for information only. It is not a public offer of securities nor a guarantee of return; figures and projections may change.",
    "Aviva keeps your name, email, phone, referral and access record to manage invitations and to contact you about the projects. Your data is never sold or passed to third parties. You can ask for it to be corrected or deleted at any time at avivaincorporadora@gmail.com.",
    "This confidentiality commitment lasts for three years from your last visit.",
  ],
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
let panel: "code" | "request" | "done" = "code";
const apply = () => {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => (el.textContent = T[lang][el.dataset.t!]));
  if (panel === "request") {
    $<HTMLElement>(".g-title").textContent = T[lang].titleReq;
    $<HTMLElement>(".g-lead").textContent = T[lang].leadReq;
  }
  const tb = $<HTMLDivElement>(".g-terms-body");
  tb.replaceChildren(...TERMS[lang].map((t) => Object.assign(document.createElement("p"), { textContent: t })));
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
  film.src = filmSrc();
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

/* ---------- request access ---------- */
const show = (p: typeof panel) => {
  panel = p;
  document.querySelectorAll<HTMLElement>(".g-panel").forEach((el) => (el.hidden = el.dataset.panel !== p));
  apply();
  if (p === "request") $<HTMLInputElement>('.g-req [name="name"]').focus();
  if (p === "code") input.focus();
};
document.querySelectorAll<HTMLButtonElement>("[data-go]").forEach((b) => b.addEventListener("click", () => show(b.dataset.go as typeof panel)));
if (location.hash === "#solicitar" || location.hash === "#request") show("request");

const terms = $<HTMLDialogElement>(".g-terms");
document.querySelector("[data-terms]")!.addEventListener("click", (e) => {
  e.preventDefault();
  terms.showModal();
});
terms.querySelector("[data-close]")!.addEventListener("click", () => {
  terms.close();
  $<HTMLInputElement>('.g-req [name="nda"]').checked = true;
});
terms.addEventListener("click", (e) => e.target === terms && terms.close());

const req = $<HTMLFormElement>(".g-req");
const rmsg = $<HTMLParagraphElement>(".g-rmsg");
req.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(req);
  const v = (k: string) => String(f.get(k) || "").trim();
  const body = { name: v("name"), email: v("email"), phone: v("phone"), referral: v("referral"), website: v("website"), nda: f.get("nda") === "on", lang };
  req.querySelectorAll(".bad").forEach((el) => el.classList.remove("bad"));
  const mark = (k: string) => req.querySelector(`[name="${k}"]`)?.closest("label")?.classList.add("bad");
  const empty = (["name", "email", "phone", "referral"] as const).filter((k) => body[k].length < 2);
  if (empty.length) return (empty.forEach(mark), (rmsg.textContent = T[lang].missing));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) return (mark("email"), (rmsg.textContent = T[lang].badEmail));
  if (body.phone.replace(/\D/g, "").length < 8) return (mark("phone"), (rmsg.textContent = T[lang].badPhone));
  if (!body.nda) return (mark("nda"), (rmsg.textContent = T[lang].needNda));
  rmsg.textContent = "";
  req.classList.add("busy");
  try {
    if (PREVIEW) return void (location.href = "inicio.html");
    const r = await fetch("/gate/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), credentials: "same-origin" });
    const d = (await r.json().catch(() => ({}))) as { ok?: boolean; emailed?: boolean; error?: string; fields?: string[] };
    if (r.ok && d.ok) {
      const first = body.name.split(" ")[0];
      show("done");
      $<HTMLElement>(".g-title").textContent = T[lang].welcome.replace("{name}", first);
      $<HTMLElement>(".g-lead").textContent = (d.emailed ? T[lang].done : T[lang].doneNoMail).replace("{email}", body.email);
      setTimeout(() => {
        document.body.classList.add("leaving");
        setTimeout(() => location.replace("/"), 700);
      }, 2600);
      return;
    }
    (d.fields || []).forEach(mark);
    rmsg.textContent = r.status === 429 ? T[lang].slow : d.error === "closed" ? T[lang].closed : d.fields?.length ? T[lang].missing : T[lang].fail;
  } catch {
    rmsg.textContent = T[lang].fail;
  }
  req.classList.remove("busy");
});
