/* SCRIPT.JS — monta a página a partir do config.js e cuida das interações. */

// Link do WhatsApp com mensagem pré-preenchida
const wa = (texto) => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(texto)}`;
if (!LOJA.whatsapp) console.warn("WhatsApp ainda não configurado em config.js");

const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Links e textos vindos do config ---------- */
document.querySelectorAll("[data-wa]").forEach((a) => (a.href = wa(LOJA.msgGeral)));
document.querySelectorAll("[data-ig]").forEach((a) => (a.href = LOJA.instagram));
$("#ig-user").textContent = LOJA.instagramUsuario;
$("#endereco").textContent = LOJA.endereco;
$("#mapa").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(LOJA.endereco);
$("#horario").textContent = LOJA.horario || "Horário de funcionamento a confirmar";
$("#ano").textContent = new Date().getFullYear();

/* ---------- Seleção da Fátima ---------- */
$("#selecao-lista").innerHTML = SELECAO.map((p) => `
  <article class="card reveal">
    <div class="foto">
      <img src="${p.imagem}" alt="${esc(p.nome)}" width="400" height="500" loading="lazy" style="object-position:${p.pos || "50% 50%"}">
      ${LOJA.modoPrototipo ? '<span class="selo">Foto de referência</span>' : ""}
    </div>
    <div class="info"><h3>${esc(p.nome)}</h3>
      <a class="btn btn-sm" href="${wa(LOJA.msgPeca.replace("{peca}", p.nome))}" target="_blank" rel="noopener">Consultar pelo WhatsApp</a>
    </div></article>`).join("");

/* ---------- Animação de entrada (respeita movimento reduzido) ---------- */
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
  : null;
document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

/* ---------- Menu mobile e cabeçalho ---------- */
const btn = $("#burger"), nav = $("#nav");
btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });
addEventListener("scroll", () => $("header").classList.toggle("solid", scrollY > 20), { passive: true });
