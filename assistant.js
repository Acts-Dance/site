/* Assistant des candidats de ACTS : bouton et fenêtre de discussion. */
(() => {
const me = document.currentScript, API = me.dataset.api, LOGO = new URL("img/logo-noir.png", me.src).href;
if (!API) return;
const T = {
 fr:{b:"Une question ?",t:"Assistant des candidats",h:"Bonjour et bienvenue chez ACTS. Une question sur l'audition, la formation ou les frais ? Écrivez dans votre langue.",p:"Votre question",s:"Envoyer",x:"Fermer",n:"Assistant IA (intelligence artificielle) : il peut se tromper. N'indiquez aucune donnée personnelle.",e:"La réponse n'est pas arrivée. Réessayez, ou écrivez à contact@acts-dance.com.",r:"Trop de questions à la suite. Réessayez dans une minute."},
 en:{b:"Any questions?",t:"Applicants' assistant",h:"Hello and welcome to ACTS. Any questions about auditions, the programme or fees? Write in your own language.",p:"Your question",s:"Send",x:"Close",n:"AI (artificial intelligence) assistant: it can make mistakes. Please do not share personal data.",e:"The answer did not arrive. Try again, or write to contact@acts-dance.com.",r:"Too many questions in a row. Try again in a minute."},
 it:{b:"Una domanda?",t:"Assistente per i candidati",h:"Ciao e benvenuti in ACTS. Una domanda sull'audizione, la formazione o i costi? Scrivi nella tua lingua.",p:"La tua domanda",s:"Invia",x:"Chiudi",n:"Assistente IA (intelligenza artificiale): può sbagliare. Non indicare dati personali.",e:"La risposta non è arrivata. Riprova, o scrivi a contact@acts-dance.com.",r:"Troppe domande di seguito. Riprova tra un minuto."}
}[(document.documentElement.lang || "fr").slice(0,2)] || null;
if (!T) return;
const host = document.createElement("div"), R = host.attachShadow({mode:"open"});
R.innerHTML = `<style>
*{box-sizing:border-box}:host{all:initial}
button,textarea{font:16px/1.4 Arial,Helvetica,sans-serif;border-radius:0}button{cursor:pointer}
:focus-visible{outline:3px solid #962015;outline-offset:2px}
#o{position:fixed;z-index:9000;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));background:#962015;color:#fff;border:1px solid #fff;border-radius:999px;height:34px;padding:0 13px;font-size:13px;line-height:1}
#o::after{content:"";position:absolute;inset:-6px}
#w{position:fixed;z-index:9001;right:16px;bottom:16px;width:min(400px,calc(100vw - 32px));height:min(640px,calc(100dvh - 32px));background:#fff;color:#000;border:1px solid #000;display:flex;flex-direction:column;font:16px/1.5 Arial,Helvetica,sans-serif;box-shadow:0 12px 40px #0006}
#w[hidden],#o[hidden]{display:none}
header{flex:none;background:#000;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:10px 14px}
header img{height:88px;width:auto;display:block}#x{background:none;border:0;color:#fff;text-decoration:underline;min-height:44px}
header :focus-visible{outline-color:#fff}
#l{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:10px}
.m{max-width:88%;padding:10px 13px;white-space:pre-wrap;overflow-wrap:anywhere}.a{background:#f1f1f1;align-self:flex-start}.u{background:#000;color:#fff;align-self:flex-end}.m a{color:#962015}
form{display:flex;gap:8px;padding:10px 14px;border-top:1px solid #000;margin:0}textarea{flex:1;min-width:0;height:46px;padding:10px;border:1px solid #000;resize:none;background:#fff;color:#000}
#s{background:#962015;color:#fff;border:0;padding:0 16px}#s:disabled{background:#767676}
p{font-size:13px;margin:0;padding:0 14px 12px;color:#333}
#w:focus{outline:0}
@media(max-width:600px),(pointer:coarse) and (max-height:500px){#w{inset:0;width:100%;height:100dvh;border:0;box-shadow:none}header{padding:8px 14px}header img{height:72px}}
</style><button id="o" type="button"></button>
<section id="w" role="dialog" tabindex="-1" hidden><header><img alt="ACTS, École de danse contemporaine de Paris"><button id="x" type="button"></button></header><div id="l" aria-live="polite"></div><form><textarea id="q" dir="auto" maxlength="1500"></textarea><button id="s"></button></form><p></p></section>`;
const $ = s => R.querySelector(s), w = $("#w"), log = $("#l"), q = $("#q");
$("#o").textContent = T.b; $("#x").textContent = T.x; $("#s").textContent = T.s; $("p").textContent = T.n;
q.placeholder = T.p; q.setAttribute("aria-label", T.p); w.setAttribute("aria-label", T.t);
let talk = [], busy = false;
try { const v = JSON.parse(sessionStorage.getItem("acts-assistant")); if (Array.isArray(v)) talk = v.filter(m => m && typeof m.content === "string"); } catch {}
function fill(el, text) {
  el.textContent = "";
  text.split(/(https:\/\/www\.acts-dance\.com[\w\/.-]*[\w\/])/).forEach((p, i) => {
    if (i % 2) { const a = document.createElement("a"); a.href = p; a.textContent = p.replace("https://www.", ""); el.append(a); } else el.append(p);
  });
}
function bubble(c, t) { const d = document.createElement("div"); d.className = "m " + c; d.dir = "auto"; fill(d, t); log.append(d); log.scrollTop = log.scrollHeight; return d; }
bubble("a", T.h); talk.forEach(m => bubble(m.role === "user" ? "u" : "a", m.content));
/* téléphone : la fenêtre suit la partie visible de l'écran, pour que le bandeau reste en haut quand le clavier s'ouvre */
const vv = window.visualViewport, petit = matchMedia("(max-width:600px),(pointer:coarse) and (max-height:500px)"), souris = matchMedia("(hover:hover) and (pointer:fine)");
const fit = () => {
  const plein = !w.hidden && petit.matches;
  document.documentElement.style.overflow = plein ? "hidden" : "";
  if (plein && vv && vv.scale < 1.05) { w.style.top = vv.offsetTop + "px"; w.style.bottom = "auto"; w.style.height = vv.height + "px"; log.scrollTop = log.scrollHeight; }
  else w.style.top = w.style.bottom = w.style.height = "";
};
if (vv) { vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); }
petit.addEventListener("change", fit);
const open = o => { w.hidden = !o; $("#o").hidden = o; if (o) { $("#x").parentNode.querySelector("img").src = LOGO; fit(); log.scrollTop = log.scrollHeight; (souris.matches ? q : w).focus({preventScroll:true}); } else { fit(); $("#o").focus({preventScroll:true}); } };
$("#o").onclick = () => open(true); $("#x").onclick = () => open(false);
w.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); open(false); } });
for (const t of ["touchstart", "touchend"]) host.addEventListener(t, e => e.stopPropagation(), {passive:true});
$("form").onsubmit = async e => {
  e.preventDefault(); const text = q.value.trim(); if (!text || busy) return;
  busy = true; $("#s").disabled = true; q.value = ""; bubble("u", text); const out = bubble("a", "…");
  const next = [...talk, {role:"user", content:text}];
  try {
    const r = await fetch(API, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({messages:next.slice(-11)})});
    if (r.status === 429) fill(out, T.r);
    else { if (!r.ok) throw 0; const {texte} = await r.json(); if (!texte) throw 0; fill(out, texte); talk = [...next, {role:"assistant", content:texte}]; try { sessionStorage.setItem("acts-assistant", JSON.stringify(talk.slice(-20))); } catch {} }
  } catch { fill(out, T.e); if (!q.value) q.value = text; }
  busy = false; $("#s").disabled = false; log.scrollTop = log.scrollHeight;
};
q.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("form").requestSubmit(); } };
document.body.append(host);
})();
