/* Assistant des candidats de ACTS : bouton et fenêtre de discussion, version sombre selon la charte (rouge #962015, noir, blanc ; Syne et Arial). */
(() => {
const me = document.currentScript, API = me.dataset.api, LOGO = new URL("img/logo-noir.png", me.src).href;
if (!API) return;
const T = {
 fr:{b:"Une question ?",t:"Assistant des candidats",h:"Une question ?",d:"Audition, formation, frais : écrivez dans votre langue.",l:["Puis-je auditionner à distance ?","Combien coûte la formation ?","Quel niveau faut-il pour candidater ?","Le diplôme est-il reconnu ?"],p:"Votre question",s:"Envoyer",x:"Fermer",w:"L'assistant écrit",n:"Assistant IA (intelligence artificielle) : il peut se tromper. N'indiquez aucune donnée personnelle.",e:"La réponse n'est pas arrivée. Réessayez, ou écrivez à contact@acts-dance.com.",r:"Trop de questions à la suite. Réessayez dans une minute."},
 en:{b:"Any questions?",t:"Applicants' assistant",h:"Any questions?",d:"Auditions, programme, fees: write in your own language.",l:["Can I audition remotely?","How much does the programme cost?","What level do I need to apply?","Is the diploma recognised?"],p:"Your question",s:"Send",x:"Close",w:"The assistant is writing",n:"AI (artificial intelligence) assistant: it can make mistakes. Please do not share personal data.",e:"The answer did not arrive. Try again, or write to contact@acts-dance.com.",r:"Too many questions in a row. Try again in a minute."},
 it:{b:"Una domanda?",t:"Assistente per i candidati",h:"Una domanda?",d:"Audizione, formazione, costi: scrivi nella tua lingua.",l:["Posso fare l'audizione a distanza?","Quanto costa la formazione?","Che livello serve per candidarsi?","Il diploma è riconosciuto?"],p:"La tua domanda",s:"Invia",x:"Chiudi",w:"L'assistente sta scrivendo",n:"Assistente IA (intelligenza artificiale): può sbagliare. Non indicare dati personali.",e:"La risposta non è arrivata. Riprova, o scrivi a contact@acts-dance.com.",r:"Troppe domande di seguito. Riprova tra un minuto."}
}[(document.documentElement.lang || "fr").slice(0,2)] || null;
if (!T) return;
const host = document.createElement("div"), R = host.attachShadow({mode:"open"});
R.innerHTML = `<style>
:host{all:initial;color-scheme:dark}*{box-sizing:border-box;margin:0}
button,textarea{font:16px/1.45 Arial,Helvetica,sans-serif;color:#fff}button{cursor:pointer;background:none;border:0;padding:0}
:focus-visible{outline:2px solid #fff;outline-offset:3px}
[hidden]{display:none!important}
#o{position:fixed;z-index:9000;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));background:#962015;border:1px solid #fff;border-radius:999px;height:34px;padding:0 13px;font-size:13px;line-height:1}
#o::after{content:"";position:absolute;inset:-6px}
#w{position:fixed;z-index:9001;right:16px;bottom:16px;width:min(410px,calc(100vw - 32px));height:min(680px,calc(100dvh - 32px));background:#000;color:#fff;border:1px solid #ffffff40;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;font:16px/1.5 Arial,Helvetica,sans-serif;animation:rideau .5s cubic-bezier(.2,.8,.2,1)}
#w:focus{outline:0}
@keyframes rideau{from{clip-path:inset(100% 0 0 0 round 20px)}to{clip-path:inset(0 0 0 0 round 20px)}}
header{flex:none;display:flex;justify-content:space-between;align-items:flex-start;padding:16px 16px 12px 20px}
header img{height:148px;width:auto;display:block;transition:height .45s cubic-bezier(.2,.8,.2,1)}
.parle header{border-bottom:1px solid #ffffff2e}.parle header img{height:76px}
#x{flex:none;width:44px;height:44px;border:1px solid #fff;border-radius:50%;display:grid;place-items:center}
#x:hover,#x:focus-visible{background:#962015}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}
#l{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:8px 20px 20px;display:flex;flex-direction:column;gap:18px;scrollbar-width:thin;scrollbar-color:#962015 #000}
h2{font:500 32px/1.08 Syne,Arial,sans-serif}
#a>p{margin:10px 0 18px;max-width:30ch}
#a button{display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:50px;padding:10px 0;border-top:1px solid #ffffff2e;text-align:start}
#a button:last-child{border-bottom:1px solid #ffffff2e}
#a button svg{flex:none;width:30px;height:30px;padding:7px;border-radius:50%;background:#962015;transition:transform .25s}
#a button:hover svg{transform:translateX(4px)}
.m{white-space:pre-wrap;overflow-wrap:anywhere}
.u{align-self:flex-end;max-width:84%;background:#962015;padding:10px 16px;border-radius:20px 20px 4px 20px}
.a{align-self:flex-start;max-width:94%}
.m a{color:#fff;text-decoration:underline;text-decoration-color:#962015;text-decoration-thickness:2px;text-underline-offset:4px}
.a a{display:inline-block;margin-top:6px}
.pts{display:flex;gap:7px;padding:8px 0}.pts i{width:9px;height:9px;border-radius:50%;background:#962015;animation:pas 1.1s infinite ease-in-out}
.pts i:nth-child(2){animation-delay:.14s}.pts i:nth-child(3){animation-delay:.28s}
@keyframes pas{0%,60%,100%{transform:none}30%{transform:translateY(-9px)}}
form{flex:none;display:flex;align-items:flex-end;gap:10px;margin:0 16px;padding:5px 5px 5px 18px;border:1px solid #ffffff8c;border-radius:26px}
form:focus-within{border-color:#fff}
#q{flex:1;min-width:0;height:40px;max-height:112px;padding:8px 0;border:0;background:none;resize:none;outline:0}#q::placeholder{color:#b8b8b8;opacity:1}
#s{flex:none;width:40px;height:40px;border-radius:50%;background:#962015;display:grid;place-items:center}#s:disabled{background:#333;color:#999;cursor:default}
#n{flex:none;font-size:12.5px;line-height:1.4;color:#b8b8b8;padding:10px 20px 14px}
#w.bas header img{height:60px}#w.bas header{padding-block:8px}#w.bas #n{display:none}#w.bas form{margin-bottom:10px}
@media(max-width:600px),(pointer:coarse) and (max-height:500px){#w{inset:0;width:100%;height:100dvh;border:0;border-radius:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style><button id="o" type="button"></button>
<section id="w" role="dialog" tabindex="-1" hidden><header><img alt="ACTS, École de danse contemporaine de Paris"><button id="x" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></header>
<div id="l" aria-live="polite"><div id="a"><h2></h2><p></p></div></div>
<form><textarea id="q" dir="auto" maxlength="1500" rows="1"></textarea><button id="s" type="submit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg></button></form><p id="n"></p></section>`;
const $ = s => R.querySelector(s), w = $("#w"), log = $("#l"), q = $("#q"), s = $("#s");
$("#o").textContent = T.b; $("h2").textContent = T.h; $("#a p").textContent = T.d; $("#n").textContent = T.n;
$("#x").setAttribute("aria-label", T.x); s.setAttribute("aria-label", T.s);
q.placeholder = T.p; q.setAttribute("aria-label", T.p); w.setAttribute("aria-label", T.t);
for (const t of T.l) { const b = document.createElement("button"); b.type = "button"; b.append(t); b.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>'); b.onclick = () => envoyer(t); $("#a").append(b); }
let talk = [], busy = false;
try { const v = JSON.parse(sessionStorage.getItem("acts-assistant")); if (Array.isArray(v)) talk = v.filter(m => m && typeof m.content === "string"); } catch {}
function fill(el, text) {
  el.textContent = "";
  text.split(/(https:\/\/www\.acts-dance\.com[\w\/.-]*[\w\/])/).forEach((p, i) => {
    if (i % 2) { const a = document.createElement("a"); a.href = p; a.textContent = p.replace("https://www.", ""); el.append(a); } else el.append(p);
  });
}
function bubble(c, t) { const d = document.createElement("div"); d.className = "m " + c; d.dir = "auto"; fill(d, t); log.append(d); return d; }
const bout = () => { log.scrollTop = log.scrollHeight; }, etat = () => { const p = talk.length > 0 || busy; w.classList.toggle("parle", p); $("#a").hidden = p; s.disabled = busy || !q.value.trim(); };
const taille = () => { q.style.height = "40px"; q.style.height = Math.min(112, Math.max(40, q.scrollHeight)) + "px"; };
talk.forEach(m => bubble(m.role === "user" ? "u" : "a", m.content)); etat();
/* téléphone : la fenêtre suit la partie visible de l'écran, pour que le bandeau reste en haut quand le clavier s'ouvre */
const vv = window.visualViewport, petit = matchMedia("(max-width:600px),(pointer:coarse) and (max-height:500px)"), souris = matchMedia("(hover:hover) and (pointer:fine)");
const fit = () => {
  const plein = !w.hidden && petit.matches;
  document.documentElement.style.overflow = plein ? "hidden" : "";
  if (plein && vv && vv.scale < 1.05) { w.style.top = vv.offsetTop + "px"; w.style.bottom = "auto"; w.style.height = vv.height + "px"; if (talk.length) bout(); }
  else w.style.top = w.style.bottom = w.style.height = "";
  w.classList.toggle("bas", plein && !!vv && vv.height < 520);
};
if (vv) { vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); }
petit.addEventListener("change", fit);
const open = o => { w.hidden = !o; $("#o").hidden = o; if (o) { $("header img").src = LOGO; fit(); if (talk.length) bout(); (souris.matches ? q : w).focus({preventScroll:true}); } else { fit(); $("#o").focus({preventScroll:true}); } };
$("#o").onclick = () => open(true); $("#x").onclick = () => open(false);
w.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); open(false); } });
for (const t of ["touchstart", "touchend"]) host.addEventListener(t, e => e.stopPropagation(), {passive:true});
const demander = window.actsDemande || (async messages => {
  const r = await fetch(API, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({messages})});
  if (r.status === 429) throw {trop:1}; if (!r.ok) throw 0;
  return (await r.json()).texte;
});
async function envoyer(text) {
  text = text.trim(); if (!text || busy) return;
  busy = true; q.value = ""; taille(); R.querySelectorAll(".err").forEach(x => x.remove()); etat(); const moi = bubble("u", text), out = bubble("a", "");
  const pts = document.createElement("span"); pts.className = "pts"; pts.setAttribute("role", "status"); pts.setAttribute("aria-label", T.w); pts.innerHTML = "<i></i><i></i><i></i>"; out.append(pts); bout();
  const next = [...talk, {role:"user", content:text}];
  try {
    const texte = await demander(next.slice(-11)); if (!texte) throw 0;
    fill(out, texte); talk = [...next, {role:"assistant", content:texte}];
    try { sessionStorage.setItem("acts-assistant", JSON.stringify(talk.slice(-20))); } catch {}
  } catch (e) { fill(out, e?.message || (e?.trop ? T.r : T.e)); out.classList.add("err"); moi.classList.add("err"); if (!q.value) { q.value = text; taille(); } }
  busy = false; w.classList.add("parle"); s.disabled = !q.value.trim(); bout();
}
$("form").onsubmit = e => { e.preventDefault(); envoyer(q.value); };
q.oninput = () => { taille(); s.disabled = busy || !q.value.trim(); };
q.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); envoyer(q.value); } };
document.body.append(host);
if (me.hasAttribute("data-ouvert")) open(true);
})();
