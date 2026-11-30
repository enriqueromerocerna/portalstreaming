/* PORTAL STREAMING – diseño y datos (web pública + panel admin) */
window.FB_CONFIG = { // <- PEGA AQUÍ tu config de Firebase
  apiKey: "TU_API_KEY", authDomain: "TU_PROYECTO.firebaseapp.com", projectId: "TU_PROYECTO", appId: "TU_APP_ID"
};
const B = "https://enriqueromerocerna.github.io/portalstreaming/";
window.PORTAL_LOGOS = {
  "Netflix": "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  "Disney+": B + "logo-disney.jpg", "Max": B + "logo-max.jpg", "Prime Video": B + "logo-primevideo.jpg",
  "YouTube Premium": B + "logo-youtube.jpg", "Spotify": B + "logo-spotify.jpg", "DGO": B + "logo-dgo.jpg",
  "Paramount+": B + "logo-paramount.jpg", "Movistar Play": B + "logo-movistar.jpg", "Crunchyroll": B + "logo-crunchyroll.jpg",
  "Apple TV+": B + "logo-appletv.jpg", "ViX": B + "logo-vix.jpg", "Canva": B + "logo-canva.jpg",
  "CapCut Pro": B + "logo-capcut.jpg", "ChatGPT": B + "logo-chatgpt.jpg", "Office 365": B + "logo-office365.jpg"
};
const G = "Garantía todo el mes";
const DEF = [
  ["Netflix", 18, `Perfil personal|Calidad HD / 4K|${G}`], ["Disney+", 20, `Perfil personal|Disney, Pixar, Marvel y Star Wars|${G}`],
  ["Max", 15, `Perfil personal|Estrenos de HBO|${G}`], ["Prime Video", 15, `Perfil personal|Películas y series originales|${G}`],
  ["YouTube Premium", 12, "Videos sin anuncios|Incluye YouTube Music|Reproducción en segundo plano"],
  ["Crunchyroll", 10, "Perfil personal|Anime sin anuncios|Estrenos del mismo día"], ["Paramount+", 15, `Perfil personal|Series y películas|${G}`],
  ["ViX", 10, `Perfil personal|Novelas, series y fútbol|${G}`], ["Apple TV+", 13, `Perfil personal|Series originales de Apple|${G}`],
  ["Spotify", 13, `Música sin anuncios|Descargas sin internet|${G}`, "Música"]
];
const CB = [["Dúo Favorito", "Netflix + Disney+"], ["Dúo Series", "Netflix + Max"], ["Dúo Maratón", "Netflix + Prime Video"],
  ["Trío Cinéfilo", "Netflix + Disney+ + Max"], ["Trío Total", "Netflix + Disney+ + Prime Video"]];
window.PORTAL_DEFAULT = {
  brand: "PORTAL STREAMING", whatsapp: "51904609346", color: "#e11d2e",
  heroTitle: "Todo el entretenimiento en un solo lugar",
  heroSub: "Cuentas y perfiles originales, activación inmediata y soporte por WhatsApp.",
  heroImg: "", logo: "", footer: "© 2026 PORTAL STREAMING",
  platforms: DEF.map(x => ({ name: x[0], logo: "", desc: x[2], cat: x[3] || "Streaming", plans: [{ label: "1 mes", price: x[1] }] })),
  combos: CB.map(x => ({ name: x[0], desc: x[1], price: "Precio a consultar" })),
  pagos: [{ name: "Yape", number: "+51 906 591 534", holder: "Enrique R.", img: "" }, { name: "Plin", number: "+51 906 591 534", holder: "Enrique R.", img: "" }]
};
const REV = [["Rosa M.", "Me activaron Netflix en 10 minutos. Rápido y confiable, ya voy 4 meses comprando aquí.", 5], ["Luis A.", "Excelente atención por WhatsApp, me ayudaron a ponerlo en mi Smart TV paso a paso.", 5],
  ["Carla P.", "El combo con Disney+ me sale mucho más barato que pagar cada uno. 100% recomendado.", 5], ["Jorge R.", "Tuve un problema con mi perfil y me lo repusieron al toque. Muy serios.", 5],
  ["Milagros T.", "Pagué con Yape y en minutos ya tenía mi cuenta. Precios justos.", 5], ["Diego S.", "Buen servicio y cumplen. De noche a veces demoran un poquito en responder.", 4]];
const WHY = [["Activación inmediata", "Pagas y en minutos recibes tu cuenta lista para darle play.", "#6b21a8,#1e0a2e"], ["Soporte real por WhatsApp", "Te acompañamos antes, durante y después de tu compra.", "#be123c,#2a0610"], ["Garantía todo el mes", "Si algo falla, lo solucionamos o te reponemos el acceso.", "#b45309,#220f04"]];
const STEPS = [["Elige tu plan", "Mira las plataformas y escoge la que quieras."], ["Escríbenos", "Te atendemos por WhatsApp y confirmas tu pago."], ["Activa y disfruta", "Recibes tu perfil listo en minutos."]];

const run = function () {
  const d = document; d.documentElement.classList.add("js");
  if (!window._pl) { window._pl = 1;
    d.addEventListener("click", e => {
      const a = e.target.closest('a[href^="#"]');
      if (a) { const t = d.getElementById(a.getAttribute("href").slice(1)); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); } return; }
      const ch = e.target.closest(".ch");
      if (ch) { const c = ch.closest(".pc"); c.querySelectorAll(".ch").forEach(x => x.classList.toggle("on", x == ch)); c.querySelector(".pr").textContent = ch.dataset.p; c.querySelector(".bu").href = ch.dataset.h; c.querySelector(".bd").textContent = ch.textContent; return; }
      const tb = e.target.closest(".tb");
      if (tb) { d.querySelectorAll(".tb").forEach(x => x.classList.toggle("on", x == tb)); d.querySelectorAll(".pc").forEach(c => c.style.display = (tb.dataset.c == "*" || c.dataset.c == tb.dataset.c) ? "" : "none"); d.querySelectorAll(".sec").forEach(s => s.style.display = [...s.querySelectorAll(".pc")].some(c => c.style.display != "none") ? "" : "none"); return; }
      const ar = e.target.closest(".ar");
      if (ar) { const r = d.getElementById("top"); r.scrollBy({ left: ar.dataset.d * r.clientWidth * .8, behavior: "smooth" }); return; }
      const q = e.target.closest(".q"); if (q) q.parentElement.classList.toggle("open");
    });
  }
  const rv = d.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) { const o = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); o.unobserve(x.target); } }), { threshold: .1 }); rv.forEach(x => o.observe(x)); }
  else rv.forEach(x => x.classList.add("in"));
};

window.PortalRender = {
  js: "(" + run + ")()",
  fonts: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&display=swap",
  parts(c) {
    const e = s => String(s ?? "").replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
    const num = String(c.whatsapp || "").replace(/\D/g, "");
    const wa = t => `https://wa.me/${num}${t ? "?text=" + encodeURIComponent(t) : ""}`;
    const hue = n => [...String(n)].reduce((a, ch) => a + ch.charCodeAt(0), 0) * 37 % 360;
    const bg = n => `linear-gradient(160deg,hsl(${hue(n)} 62% 34%),hsl(${(hue(n) + 40) % 360} 55% 11%))`;
    const lw = (n, u) => { const s = u || PORTAL_LOGOS[n] || ""; return `<div class=lw><span>${e(String(n).slice(0, 2))}</span>${s ? `<img src="${s}" alt="" onerror="this.style.display='none'">` : ""}</div>`; };
    const P = c.platforms || [], cats = [...new Set(P.map(p => p.cat || "Streaming"))];
    const min = Math.min(...P.flatMap(p => p.plans.map(q => +q.price)).filter(x => x > 0));
    const css = `:root{--a:${e(c.color)}}*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:#0b0709;color:#fff;font-family:Inter,system-ui,sans-serif;line-height:1.45;overflow-x:hidden}
h1,h2,.bb{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;letter-spacing:.5px;text-transform:uppercase}a{color:inherit;text-decoration:none}.w{max-width:1180px;margin:auto;padding:0 18px}
.hd{position:sticky;top:0;z-index:20;background:#0b0709d9;backdrop-filter:blur(10px);border-bottom:1px solid #ffffff14}.hd .w{display:flex;align-items:center;gap:22px;height:58px}
.lg{display:flex;align-items:center;gap:8px;font-family:'Bebas Neue',Impact;font-size:23px;color:var(--a);letter-spacing:1px}.lg i{font-style:normal;background:var(--a);color:#fff;width:26px;height:26px;border-radius:6px;display:grid;place-items:center;font-size:17px}.lg img{height:30px}
.hd nav{display:flex;gap:18px;font-size:13px;color:#ccc;flex:1}.hd nav a:hover{color:#fff}
.btn{background:var(--a);color:#fff;padding:9px 16px;border-radius:6px;font-weight:700;font-size:13px;display:inline-flex;gap:6px;align-items:center;transition:.2s}.btn:hover{filter:brightness(1.15);transform:translateY(-1px)}
.btn.k{background:#fff;color:#000}.btn.g{background:#ffffff26}.btn.l{padding:13px 22px;font-size:14px}
.hero{min-height:min(80vh,580px);display:flex;align-items:center;position:relative;overflow:hidden;background:radial-gradient(900px 420px at 80% 15%,color-mix(in srgb,var(--a) 50%,transparent),transparent),#140709 center/cover}
.hero::after{content:"";position:absolute;inset:auto 0 0;height:140px;background:linear-gradient(transparent,#0b0709)}.hero .w{position:relative;z-index:2;padding-top:40px;padding-bottom:70px;width:100%}
.hero h1{font-size:clamp(44px,9vw,84px);line-height:.93;margin:0 0 14px;max-width:600px;animation:up .8s both}.hero p{max-width:460px;color:#ddd;font-size:15px;margin:0;animation:up .8s .2s both}
.st{display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:12px;margin:0 0 14px;animation:up .8s .1s both}.st b{background:var(--a);padding:2px 7px;border-radius:4px}.st span{border:1px solid #fff4;padding:1px 7px;border-radius:4px;color:#ccc}
.hb{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;animation:up .8s .35s both}@keyframes up{from{opacity:0;transform:translateY(24px)}}
section{padding:34px 0}h2{font-size:clamp(28px,5vw,40px);margin:0 0 16px}.hr{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.hr small{color:#888;font-size:12px}
.ars{display:flex;gap:8px}.ar{width:32px;height:32px;border-radius:50%;border:1px solid #fff3;background:#0006;color:#fff;cursor:pointer;font-size:16px}.ar:hover{background:var(--a)}
#top{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 0 12px;scrollbar-width:none}#top::-webkit-scrollbar{display:none}
.tn{display:flex;align-items:flex-end;flex:none;scroll-snap-align:start;margin-right:10px}
.tn i{font:400 clamp(160px,24vw,240px)/.76 'Bebas Neue',Impact,sans-serif;font-style:normal;color:#0b0709;-webkit-text-stroke:3px #5d5d62;margin-right:-36px}
.tc{position:relative;z-index:1;width:clamp(118px,17vw,172px);aspect-ratio:2/3;border-radius:6px;padding:10px;display:flex;flex-direction:column;justify-content:flex-end;transition:.3s}.tc:hover{transform:scale(1.06) translateY(-4px)}
.t10{position:absolute;top:0;right:8px;background:var(--a);font-size:8px;font-weight:800;text-align:center;padding:4px 4px 7px;line-height:1.1}
.ti{display:flex;gap:6px;align-items:center}.ti .lw{width:34px;height:34px;flex:none;border-radius:8px}.ti b{font-size:12px;display:block;text-transform:uppercase}.ti small{font-size:11px;background:#0009;padding:0 5px;border-radius:3px}
.lw{position:relative;background:#0d0d0f;border:1px solid #ffffff22;overflow:hidden;display:grid;place-items:center}.lw span{color:#888;font-weight:800;font-size:13px}.lw img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:12%;background:#0d0d0f}
.tabs{display:flex;gap:8px;margin:0 0 18px;flex-wrap:wrap}.tb{border:1px solid #fff3;background:#ffffff0d;color:#fff;border-radius:999px;padding:6px 14px;font-size:12px;font-weight:600;cursor:pointer}.tb.on{background:var(--a);border-color:var(--a)}
.sec h3{margin:18px 0 12px;font-size:15px;display:flex;align-items:center;gap:8px}.sec h3::before{content:"";width:7px;height:7px;background:var(--a);border-radius:50%}.sec h3::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#fff3,transparent)}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.pc{background:#171316;border:1px solid #ffffff14;border-radius:12px;overflow:hidden;position:relative;transition:.3s}.pc:hover{transform:translateY(-6px);border-color:var(--a);box-shadow:0 12px 34px #0009,0 0 0 1px var(--a)}
.bn{height:96px;position:relative;display:grid;place-items:center}.bn .lw{width:54px;height:54px;border-radius:14px}.bd{position:absolute;top:8px;right:8px;background:#000a;font-size:10px;padding:2px 7px;border-radius:4px}
.mb{position:absolute;top:0;left:0;background:var(--a);font-size:9px;font-weight:800;padding:4px 8px;border-radius:0 0 6px 0}
.cb{padding:12px 14px 14px}.cb h3{margin:0 0 6px;font-size:16px;display:block}.cb h3::before,.cb h3::after{display:none}.tg{font-size:10px;border:1px solid #fff3;color:#bbb;border-radius:4px;padding:0 6px}
.cb ul{list-style:none;padding:0;margin:10px 0;font-size:12px;color:#c9c9c9;display:grid;gap:5px;min-height:60px}.cb li::before{content:"✓";color:var(--a);margin-right:6px;font-size:11px}
.chs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.ch{font-size:11px;border:1px solid #fff3;border-radius:999px;padding:3px 9px;cursor:pointer}.ch.on{background:var(--a);border-color:var(--a)}
.ft{display:flex;justify-content:space-between;align-items:center}.pr{font-size:22px;font-weight:800}
.wy{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}.wy>div{border-radius:12px;min-height:230px;padding:18px;display:flex;flex-direction:column;justify-content:flex-end;border:1px solid #ffffff14;transition:.3s}.wy>div:hover{transform:translateY(-5px)}
.wy i{font:400 44px/1 'Bebas Neue',Impact;font-style:normal;margin-bottom:auto;-webkit-text-stroke:1.5px #fff;color:transparent}.wy h4{font:400 22px 'Bebas Neue',Impact;text-transform:uppercase;margin:0;border-bottom:2px solid var(--a);padding-bottom:6px;width:fit-content}.wy p{font-size:13px;color:#ddd;margin:8px 0 0}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.chips span{border:1px solid #ffffff22;background:#ffffff0d;border-radius:999px;padding:6px 13px;font-size:12px;color:#ddd}
.cm{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}.cm .pc .bn{height:110px;gap:6px;display:flex;justify-content:center;align-items:center}.cm .lw{width:44px;height:44px;border-radius:12px}
.cm small{color:var(--a);font-size:10px;font-weight:700;letter-spacing:1px}.cm h3{margin:4px 0}.cm p{margin:0 0 12px;font-size:12px;color:#aaa}.cm .ft span{font-size:13px;font-weight:700}
.sp{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;counter-reset:s}.sp>div{background:#171316;border:1px solid #ffffff14;border-radius:12px;padding:18px;counter-increment:s}.sp>div::before{content:counter(s);display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--a);font-weight:800;margin-bottom:10px}.sp b{display:block}.sp p{margin:4px 0 0;font-size:13px;color:#aaa}
.rg{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.rg>div{background:#1b1719;border:1px solid #ffffff12;border-radius:10px;padding:14px;font-size:13px}.rg em{color:#f5b50a;font-style:normal;letter-spacing:2px;display:block}.rg p{margin:6px 0 10px}.rg b{display:flex;gap:8px;align-items:center;font-size:12px}.rg b::before{content:attr(data-i);background:var(--a);width:24px;height:24px;border-radius:50%;display:grid;place-items:center}
.fq{max-width:760px;margin:auto}.fq>div{background:#1b1719;border-radius:6px;margin-bottom:8px}.q{padding:14px 16px;display:flex;justify-content:space-between;cursor:pointer;font-size:14px}.q::after{content:"+";font-size:18px}.open .q::after{content:"–"}.an{max-height:0;overflow:hidden;padding:0 16px;font-size:13px;color:#bbb;transition:.35s}.open .an{max-height:200px;padding-bottom:14px}
.cta{text-align:center;padding:70px 0;background:radial-gradient(600px 260px at 50% 0,color-mix(in srgb,var(--a) 35%,transparent),transparent),#0b0709}.cta h2{font-size:clamp(34px,7vw,60px)}.cta p{color:#ccc}
.bar{display:flex;max-width:520px;margin:20px auto 0;background:#1b1719;border:1px solid #fff3;border-radius:6px;overflow:hidden}.bar span{flex:1;text-align:left;padding:14px;color:#888;font-size:13px}.bar b{background:var(--a);padding:14px 20px;font-size:14px}
.cta .chips{justify-content:center}.qr{width:64px;height:64px;border-radius:8px;object-fit:cover}
footer{text-align:center;padding:24px;border-top:1px solid #ffffff14;color:#888;font-size:12px}footer .bb{color:var(--a);font-size:22px;display:block}
.fab{position:fixed;right:14px;bottom:14px;background:#25d366;color:#fff;padding:12px 18px;border-radius:999px;font-weight:700;z-index:30;font-size:14px;box-shadow:0 6px 20px #0008}
.js .rv{opacity:0;transform:translateY(26px);transition:opacity .7s,transform .7s}.js .rv.in{opacity:1;transform:none}
@media(max-width:700px){.hd nav{display:none}.hd .w{justify-content:space-between}.hero{min-height:480px}.g{grid-template-columns:repeat(2,1fr);gap:10px}.cb{padding:10px}.pr{font-size:18px}.bn{height:78px}.btn.l{padding:11px 16px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.js .rv{opacity:1;transform:none}}`;
    const hero = c.heroImg ? `style="background-image:linear-gradient(90deg,#0b0709 5%,#0b070966 55%,#0b0709cc),url(${c.heroImg})"` : "";
    const card = (p, i) => { const pl = p.plans; const f = pl[0]; const hh = q => wa(`Hola, quiero ${p.name} ${q.label} S/ ${q.price}`);
      return `<div class="pc rv" data-c="${e(p.cat || "Streaming")}"><div class=bn style="background:${bg(p.name)}">${i === 0 ? "<span class=mb>MÁS VENDIDO</span>" : ""}<span class=bd>${e(f.label)}</span>${lw(p.name, p.logo)}</div><div class=cb><h3>${e(p.name)}</h3><span class=tg>Perfil</span>
<ul>${String(p.desc || "").split("|").filter(Boolean).map(x => `<li>${e(x.trim())}</li>`).join("")}</ul>${pl.length > 1 ? `<div class=chs>${pl.map((q, k) => `<span class="ch${k ? "" : " on"}" data-p="S/ ${e(q.price)}" data-h="${hh(q)}">${e(q.label)}</span>`).join("")}</div>` : ""}
<div class=ft><b class=pr>S/ ${e(f.price)}</b><a class="btn bu" href="${hh(f)}">Comprar ›</a></div></div></div>`; };
    const pagoTxt = (c.pagos || []).map(p => `${p.name}: ${p.number}${p.holder ? " (" + p.holder + ")" : ""}`).join(" · ");
    const FAQ = [["¿Cuánto demora la activación?", "Normalmente en minutos, apenas confirmamos tu pago por WhatsApp."], ["¿Tienen garantía?", "Sí, durante todo el periodo contratado. Si algo falla, lo solucionamos o reponemos el acceso."], ["¿Puedo verlo en mi Smart TV?", "Sí, funciona en TV, celular, tablet y PC con tu perfil personal."], ["¿Cómo pago?", pagoTxt || "Escríbenos por WhatsApp y te indicamos."]];
    const body = `<header class=hd><div class=w><a class=lg href=#top0>${c.logo ? `<img src="${c.logo}" alt="">` : `<i>${e(String(c.brand)[0])}</i>`}${e(c.brand)}</a><nav><a href=#plataformas>Plataformas</a><a href=#combos>Combos</a><a href=#como>Cómo comprar</a><a href=#faq>Preguntas</a></nav><a class=btn href="${wa()}">Comprar</a></div></header>
<div id=top0 class=hero ${hero}><div class=w><div class=st><b>N.º 1 en ventas hoy</b><span>Atención 24/7</span><span>${P.length} apps</span>${isFinite(min) ? `<span>Desde S/ ${min}</span>` : ""}</div><h1>${e(c.heroTitle)}</h1><p>${e(c.heroSub)}</p>
<div class=hb><a class="btn k l" href=#plataformas>▶ Ver planes</a><a class="btn g l" href="${wa("Hola, quiero información")}">Comprar por WhatsApp</a></div></div></div>
<section><div class=w><div class=hr><h2>Lo más pedido hoy</h2><div class=ars><button class=ar data-d=-1>‹</button><button class=ar data-d=1>›</button></div></div>
<div id=top>${P.slice(0, 10).map((p, i) => `<div class=tn><i>${i + 1}</i><a class=tc style="background:${bg(p.name)}" href="${wa("Hola, quiero " + p.name)}"><span class=t10>TOP<br>10</span><div class=ti>${lw(p.name, p.logo)}<div><b>${e(p.name)}</b><small>S/ ${e(p.plans[0].price)}</small></div></div></a></div>`).join("")}</div></div></section>
<section id=plataformas><div class=w><div class=hr><h2>Todas nuestras plataformas</h2><small>Precios y disponibilidad por WhatsApp</small></div>
<div class=tabs><span class="tb on" data-c="*">Todos ${P.length}</span>${cats.map(k => `<span class=tb data-c="${e(k)}">${e(k)} ${P.filter(p => (p.cat || "Streaming") == k).length}</span>`).join("")}</div>
${cats.map(k => `<div class=sec><h3>${e(k)}</h3><div class=g>${P.map((p, i) => (p.cat || "Streaming") == k ? card(p, i) : "").join("")}</div></div>`).join("")}</div></section>
<section><div class=w><small style="color:var(--a);font-weight:700;letter-spacing:2px;font-size:11px">MÁS MOTIVOS PARA ELEGIRNOS</small><h2>¿Por qué comprarnos?</h2><div class=wy>${WHY.map((x, i) => `<div class=rv style="background:linear-gradient(160deg,${x[2]})"><i>0${i + 1}</i><h4>${x[0]}</h4><p>${x[1]}</p></div>`).join("")}</div>
<div class=chips><span>Activación inmediata</span><span>Soporte por WhatsApp</span><span>Garantía todo el periodo</span><span>Cuentas originales</span></div></div></section>
<section id=combos><div class=w><h2>Combos para maratonear</h2><div class=cm>${(c.combos || []).map((x, i) => `<div class="pc rv"><div class=bn style="background:${bg(x.name)}">${i == 0 ? "<span class=mb>MÁS VENDIDO</span>" : ""}${String(x.desc).split("+").map(s => lw(s.trim())).join("")}</div><div class=cb><small>COLECCIÓN 0${i + 1} · 1 MES</small><h3>${e(x.name)}</h3><p>${String(x.desc).split("+").map(s => e(s.trim())).join(" • ")}</p><div class=ft><span>${e(x.price)}</span><a class="btn bu" href="${wa("Hola, quiero el " + x.name)}">Consultar ›</a></div></div></div>`).join("")}</div></div></section>
<section id=como><div class=w><h2>Así de fácil empieza tu maratón</h2><div class=sp>${STEPS.map(x => `<div class=rv><b>${x[0]}</b><p>${x[1]}</p></div>`).join("")}</div></div></section>
<section><div class=w><h2>Lo que dicen nuestros clientes</h2><div class=rg>${REV.map(x => `<div class=rv><em>${"★".repeat(x[2])}${"☆".repeat(5 - x[2])}</em><p>${x[1]}</p><b data-i="${x[0][0]}">${x[0]}</b></div>`).join("")}</div></div></section>
<section id=faq><div class=w><h2 style="text-align:center">Preguntas frecuentes</h2><div class=fq>${FAQ.map(x => `<div><div class=q>${e(x[0])}</div><div class=an>${e(x[1])}</div></div>`).join("")}</div></div></section>
<div class=cta><div class=w><h2>¿Listo para darle play?</h2><p>Escríbenos y activa tu cuenta hoy mismo.</p><a class=bar href="${wa("Hola, quiero activar mi cuenta")}"><span>Tu próximo estreno empieza aquí</span><b>Comenzar ›</b></a>
<div class=chips>${(c.pagos || []).map(p => `<span>${e(p.name)}</span>`).join("")}<span>Transferencia</span><span>Efectivo</span></div><div class=chips>${(c.pagos || []).filter(p => p.img).map(p => `<img class=qr src="${p.img}" alt="${e(p.name)}">`).join("")}</div></div></div>
<footer><span class=bb>${e(c.brand)}</span>${e(c.footer)}</footer><a class=fab href="${wa()}">WhatsApp</a>`;
    return [css, body];
  },
  doc(c) { const [s, b] = this.parts(c); return `<!doctype html><meta charset=utf-8><base href="${location.href.replace(/[^/]*$/, "")}"><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href="${this.fonts}"><style>${s}</style>${b}<script>${this.js}<\/script>`; },
  async mount() {
    const show = c => {
      const [s, b] = this.parts(c);
      if (!document.getElementById("pf")) document.head.insertAdjacentHTML("beforeend", `<link id=pf rel=stylesheet href="${this.fonts}"><style id=ps></style>`);
      document.getElementById("ps").textContent = s; document.title = c.brand;
      document.getElementById("portal-root").innerHTML = b; run();
    };
    show(PORTAL_DEFAULT);
    try {
      firebase.initializeApp(FB_CONFIG);
      const d = await firebase.firestore().doc("portal/config").get();
      if (d.exists) show({ ...PORTAL_DEFAULT, ...d.data() });
    } catch (x) { console.warn(x); }
  }
};
