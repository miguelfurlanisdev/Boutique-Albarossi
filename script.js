/* SCRIPT.JS — monta a página a partir do config.js e cuida das interações. */

// Monta o link do WhatsApp com mensagem pré-preenchida
const wa = (texto) =>
  `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(texto)}`;
if (!LOJA.whatsapp) console.warn("WhatsApp ainda não configurado em config.js");

const $ = (s, el = document) => el.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Links gerais (WhatsApp, Instagram, endereço) ---------- */
document.querySelectorAll("[data-wa]").forEach((a) => (a.href = wa(LOJA.msgGeral)));
document.querySelectorAll("[data-ig]").forEach((a) => (a.href = LOJA.instagram));
$("#endereco").textContent = LOJA.endereco;
$("#mapa").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(LOJA.endereco);
$("#horario").textContent = LOJA.horario || "Horário de funcionamento a confirmar";
$("#ano").textContent = new Date().getFullYear();

/* ---------- Categorias ---------- */
const temPecas = (id) => PRODUTOS.some((p) => p.categoria === id);
$("#cats").innerHTML = CATEGORIAS.map((c) => {
  const ativa = temPecas(c.id);
  const midia = c.imagem
    ? `<img src="${c.imagem}" alt="" width="400" height="500" loading="lazy">`
    : `<div class="ph" aria-hidden="true"><svg><use href="#cacto"/></svg></div>`;
  return `<${ativa ? "a href=\"#vitrine\"" : "div"} class="cat reveal ${ativa ? "" : "off"}" ${ativa ? `data-cat="${c.id}"` : ""}>
    ${midia}<span class="cat-txt"><strong>${esc(c.nome)}</strong>
    <small>${ativa ? esc(c.desc) : "Em breve"}</small></span></${ativa ? "a" : "div"}>`;
}).join("");

/* ---------- Vitrine + filtros ---------- */
function desenhaVitrine(filtro = "todas") {
  const lista = PRODUTOS.filter((p) => filtro === "todas" || p.categoria === filtro);
  $("#grade").innerHTML = lista.map((p) => {
    const cat = CATEGORIAS.find((c) => c.id === p.categoria)?.nome || "";
    const msg = LOJA.msgPeca.replace("{peca}", p.nome);
    return `<article class="card reveal">
      <div class="foto">
        <img src="${p.imagem}" alt="${esc(p.nome)}" width="400" height="500" loading="lazy" style="object-position:${p.pos || "50% 50%"}">
        ${LOJA.modoPrototipo ? '<span class="selo">Peça de referência</span>' : ""}
      </div>
      <div class="info"><small>${esc(cat)}</small><h3>${esc(p.nome)}</h3>
        ${p.preco ? `<p class="preco">${esc(p.preco)}</p>` : ""}
        <p class="disp">${esc(p.disponibilidade || "Consulte a disponibilidade")}</p>
        <a class="btn btn-sm" href="${wa(msg)}" target="_blank" rel="noopener">Consultar pelo WhatsApp</a>
      </div></article>`;
  }).join("");
  observa();
}
const ids = ["todas", ...CATEGORIAS.filter((c) => temPecas(c.id)).map((c) => c.id)];
$("#filtros").innerHTML = ids.map((id) =>
  `<button type="button" data-f="${id}" aria-pressed="${id === "todas"}">${id === "todas" ? "Todas" : CATEGORIAS.find((c) => c.id === id).nome}</button>`).join("");
function filtra(id) {
  document.querySelectorAll("#filtros button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === id));
  desenhaVitrine(id);
}
$("#filtros").addEventListener("click", (e) => e.target.dataset.f && filtra(e.target.dataset.f));
$("#cats").addEventListener("click", (e) => { const c = e.target.closest("[data-cat]"); if (c) filtra(c.dataset.cat); });

/* ---------- Animação de entrada (respeita movimento reduzido) ---------- */
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
  : null;
function observa() { document.querySelectorAll(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in"))); }

/* ---------- Menu mobile e cabeçalho ---------- */
const btn = $("#burger"), nav = $("#nav");
btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });
addEventListener("scroll", () => $("header").classList.toggle("solid", scrollY > 20), { passive: true });

desenhaVitrine();
