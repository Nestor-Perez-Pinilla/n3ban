/* =====================================================
   n3ban | Tech
   -----------------------------------------------------
   TODO LO QUE SE CAMBIA ESTÁ AQUÍ ARRIBA, EN "DATOS".
   El resto del archivo no hace falta tocarlo.
   Los textos que pongas aquí (descuentos, categorías...) escríbelos en inglés.
   ===================================================== */

const DATOS = {

  nombre: "n3ban",
  apellido: "Tech",                 // sale como "n3ban | Tech"
  frase: "Setup & Peripherals",
  foto: "fotos/perfil.jpg",
  correo: "businessn3ban@gmail.com",

  /* ---------- REDES ----------
     icono: nombre del icono de Font Awesome (fa-tiktok, fa-twitch,
     fa-youtube, fa-instagram, fa-discord, fa-x-twitter...)
     Para añadir una red: copia una línea, pégala debajo y cambia los datos. */
  redes: [
    { nombre: "TikTok", usuario: "@n3banvl", enlace: "https://www.tiktok.com/@n3banvl",   icono: "fa-brands fa-tiktok" },
    { nombre: "Twitch", usuario: "n3ban_",  enlace: "https://www.twitch.tv/n3ban_",     icono: "fa-brands fa-twitch" },
  ],

  /* ---------- CÓDIGOS DE DESCUENTO ----------
     Mientras esté vacío, la sección no aparece.
     Ejemplo para copiar dentro de los corchetes:
     { marca: "Epomaker", descuento: "10% off keyboards", codigo: "N3BAN10", enlace: "https://..." },
  */
  codigos: [
  ],

  /* ---------- PRODUCTOS ----------
     Mientras esté vacío, la sección no aparece.
     "imagen" es opcional (guárdala en la carpeta fotos).
     Ejemplo para copiar dentro de los corchetes:
     { nombre: "Epomaker HE80", categoria: "Keyboards", enlace: "https://...", imagen: "fotos/he80.jpg" },
  */
  productos: [
  ],
};


/* =====================================================
   A PARTIR DE AQUÍ NO HACE FALTA TOCAR NADA
   ===================================================== */

const $ = (id) => document.getElementById(id);

// Evita que un texto con < > rompa el HTML
const limpiar = (texto = "") =>
  String(texto).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const mailto = `mailto:${DATOS.correo}`;

// ---------- Cabecera ----------
$("foto").src = DATOS.foto;
$("foto").alt = `${DATOS.nombre} profile picture`;
$("nombre").innerHTML =
  `${limpiar(DATOS.nombre)}<span class="separador">|</span><span class="tech">${limpiar(DATOS.apellido)}</span>`;
$("frase").textContent = DATOS.frase;

// ---------- Iconos redondos (redes + correo) ----------
const iconos = [...DATOS.redes, { nombre: "Email", enlace: mailto, icono: "fa-solid fa-envelope" }];
$("iconos").innerHTML = iconos.map((r) => `
  <a href="${limpiar(r.enlace)}" ${r.enlace.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'} aria-label="${limpiar(r.nombre)}" title="${limpiar(r.nombre)}">
    <i class="${limpiar(r.icono)}"></i>
  </a>`).join("");

// ---------- Botones grandes ----------
const botones = [
  ...DATOS.redes.map((r) => ({ titulo: r.nombre, sub: r.usuario, enlace: r.enlace, icono: r.icono })),
  { titulo: "Email", sub: DATOS.correo, enlace: mailto, icono: "fa-solid fa-envelope" },
];
$("enlaces").innerHTML = botones.map((b, i) => `
  <a class="enlace" href="${limpiar(b.enlace)}" ${b.enlace.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'} style="animation-delay:${0.15 + i * 0.08}s">
    <span class="enlace-icono"><i class="${limpiar(b.icono)}"></i></span>
    <span class="enlace-texto">
      <span class="enlace-titulo">${limpiar(b.titulo)}</span>
      <span class="enlace-sub">${limpiar(b.sub)}</span>
    </span>
    <i class="fa-solid fa-arrow-right enlace-flecha"></i>
  </a>`).join("");

// ---------- Códigos de descuento ----------
if (DATOS.codigos.length) {
  $("seccion-codigos").classList.remove("oculto");
  $("codigos").innerHTML = DATOS.codigos.map((c) => `
    <div class="codigo">
      <a class="codigo-info" href="${limpiar(c.enlace)}" target="_blank" rel="noopener">
        <strong>${limpiar(c.marca)}</strong>
        <span>${limpiar(c.descuento)}</span>
      </a>
      <button type="button" data-codigo="${limpiar(c.codigo)}" title="Copy code">${limpiar(c.codigo)}</button>
    </div>`).join("");

  $("codigos").addEventListener("click", (e) => {
    const boton = e.target.closest("button[data-codigo]");
    if (!boton) return;
    const codigo = boton.dataset.codigo;
    navigator.clipboard?.writeText(codigo)
      .then(() => avisar(`Code ${codigo} copied`))
      .catch(() => avisar(`Code: ${codigo}`));
  });
}

// ---------- Productos (agrupados por categoría) ----------
if (DATOS.productos.length) {
  $("seccion-productos").classList.remove("oculto");
  const porCategoria = {};
  DATOS.productos.forEach((p) => {
    const cat = p.categoria || "Other";
    (porCategoria[cat] ||= []).push(p);
  });
  $("productos").innerHTML = Object.entries(porCategoria).map(([cat, lista]) => `
    <div class="categoria">
      <h3 class="categoria-nombre">${limpiar(cat)}</h3>
      <div class="productos-grid">
        ${lista.map((p) => `
          <a class="producto" href="${limpiar(p.enlace)}" target="_blank" rel="noopener">
            <div class="producto-imagen">
              ${p.imagen ? `<img src="${limpiar(p.imagen)}" alt="${limpiar(p.nombre)}" loading="lazy">` : '<i class="fa-solid fa-keyboard"></i>'}
            </div>
            <span class="producto-nombre">${limpiar(p.nombre)}</span>
          </a>`).join("")}
      </div>
    </div>`).join("");
}

// ---------- Botón de marcas y pie ----------
$("boton-marcas").href =
  `${mailto}?subject=${encodeURIComponent("Collaboration with " + DATOS.nombre)}`;
$("pie-texto").textContent = `© ${new Date().getFullYear()} ${DATOS.nombre} | ${DATOS.apellido}`;

// ---------- Aviso flotante ----------
let temporizador;
function avisar(texto) {
  const aviso = $("aviso");
  aviso.textContent = texto;
  aviso.classList.add("visible");
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.classList.remove("visible"), 1800);
}
