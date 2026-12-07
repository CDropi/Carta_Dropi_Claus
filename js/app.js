/* ============================================================
   LÓGICA — Carta a Dropi Claus
   Archivo: js/app.js — usa AJUSTES, IMG, TEXTOS, SOLUCIONES,
   REGALOS_FIJOS y PREGUNTAS de js/config.js. Para cambiar textos,
   preguntas o regalos no hace falta tocar este archivo.
   ============================================================ */
const app = document.getElementById('app');
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Estado de la sesión: vive en memoria y se pierde al recargar.
const estado = {
  id: crearId(),
  nombre: '',
  indice: 0,
  respuestas: {},   // id de pregunta -> id de opción
  carta: null,      // resultado calculado
};

/* ---- Utilidades ---- */
function crearId() {
  try { if (crypto.randomUUID) return crypto.randomUUID(); } catch (e) { /* sigue */ }
  return 'c-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}
function escapar(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
// Reemplaza {variables} (escapadas) y convierte **texto** en negrilla.
function texto(plantilla, datos = {}) {
  let t = escapar(plantilla).replace(/\{(\w+)\}/g, (m, k) => (k in datos ? escapar(datos[k]) : m));
  return t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
// Igual que texto() pero sin HTML: para el canvas y el Sheets.
function textoPlano(plantilla, datos = {}) {
  return plantilla.replace(/\{(\w+)\}/g, (m, k) => (k in datos ? datos[k] : m)).replace(/\*\*/g, '');
}
function primerNombre() {
  const p = estado.nombre.trim().split(/\s+/)[0] || '';
  return p.charAt(0).toLocaleUpperCase('es') + p.slice(1);
}
function minuscula(t) { return t.charAt(0).toLocaleLowerCase('es') + t.slice(1); }
function pregunta(id) { return PREGUNTAS.find(p => p.id === id); }
function opcionDe(idPregunta) {
  return pregunta(idPregunta).opciones.find(o => o.id === estado.respuestas[idPregunta]);
}

function mostrar(html, clase = '') {
  app.className = clase;
  app.innerHTML = html;
  window.scrollTo(0, 0);
  const p = app.querySelector('.pantalla');
  if (p) p.scrollTop = 0;
}
function flecha() { return `<img src="${IMG.atras}" alt="">`; }

/* ============ 1 · Portada ============ */
function pantallaPortada() {
  mostrar(`
    <section class="pantalla pantalla--portada">
      <div class="grupo-centrado">
        <img class="logo-stand" src="${IMG.logoStand}" alt="Stand de los Deseos by Dropi">
        <h1 class="titulo titulo--portada">${texto(TEXTOS.portadaTitulo)}</h1>
        <p class="subtitulo">${texto(TEXTOS.portadaSubtitulo)}</p>
        <img class="codi codi--portada" src="${IMG.codiPortada}" alt="">
        <form class="formulario-nombre" novalidate>
          <label class="etiqueta" for="nombre">${texto(TEXTOS.portadaCampo)}</label>
          <input class="campo" id="nombre" name="nombre" type="text" maxlength="60" autocomplete="name"
            placeholder="${escapar(TEXTOS.portadaPlaceholder)}" value="${escapar(estado.nombre)}">
          <p class="error" id="error-nombre" role="alert"></p>
          <button class="btn" type="submit">${texto(TEXTOS.portadaBoton)}</button>
        </form>
      </div>
    </section>`);

  const input = app.querySelector('#nombre');
  const error = app.querySelector('#error-nombre');
  input.addEventListener('input', () => { error.textContent = ''; });
  app.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    const valor = input.value.trim().replace(/\s+/g, ' ');
    if (!valor) { error.textContent = TEXTOS.portadaError; input.focus(); return; }
    estado.nombre = valor;
    pantallaInstrucciones();
  });
}

/* ============ 2 · Instrucciones ============ */
function pantallaInstrucciones() {
  mostrar(`
    <section class="pantalla pantalla--instrucciones">
      <div class="barra barra--centrada"><img class="logo-barra" src="${IMG.logoStand}" alt="Stand de los Deseos by Dropi"></div>
      <h1 class="titulo titulo--saludo">${texto(TEXTOS.instruccionesTitulo, { nombre: primerNombre() })}</h1>
      <p class="parrafo">${texto(TEXTOS.instruccionesTexto)}</p>
      <div class="escena"><img class="codi codi--escena" src="${IMG.codiInstrucciones}" alt=""></div>
      <p class="nota">${texto(TEXTOS.instruccionesNota)}</p>
      <button class="btn" type="button" id="empezar">${texto(TEXTOS.instruccionesBoton)}</button>
    </section>`);
  app.querySelector('#empezar').addEventListener('click', () => { estado.indice = 0; pantallaPregunta(); });
}

/* ============ 3 · Preguntas ============ */
let avanzando = false;

// Renglones de la carta que se va escribiendo (barra de avance).
// "nuevo": índice del renglón recién escrito, el único que se anima.
function renglones(hasta, nuevo = -1) {
  return PREGUNTAS.map((p, i) => {
    const o = opcionDe(p.id);
    if (i < hasta && o) {
      return `<li class="renglon${i === nuevo ? ' renglon--nuevo' : ''}"><span>${escapar(p.renglon)} ${escapar(minuscula(o.texto))}.</span></li>`;
    }
    if (i === hasta) return `<li class="renglon renglon--actual"><span class="cursor" aria-hidden="true"></span></li>`;
    return `<li class="renglon"></li>`;
  }).join('');
}

function pantallaPregunta() {
  const total = PREGUNTAS.length;
  const i = estado.indice;
  const p = PREGUNTAS[i];
  const elegida = estado.respuestas[p.id];

  mostrar(`
    <section class="pantalla pantalla--pregunta">
      <div class="barra">
        ${i > 0
          ? `<button class="btn-circulo" type="button" id="atras" aria-label="Volver a la pregunta anterior">${flecha()}</button>`
          : '<span class="barra-hueco" aria-hidden="true"></span>'}
        <img class="logo-barra" src="${IMG.logoStand}" alt="Stand de los Deseos by Dropi">
        <span class="barra-hueco" aria-hidden="true"></span>
      </div>

      <div class="papel papel--mini" role="progressbar" aria-label="Tu carta" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${i}">
        <img class="papel-para" src="${IMG.logoClausNaranja}" alt="Para: Dropi Claus">
        <ol class="renglones" id="renglones">${renglones(i)}</ol>
        <img class="codi codi--papel" src="${IMG.codiPreguntas}" alt="">
      </div>

      <p class="contador">${texto(TEXTOS.contador, { n: i + 1, total })}</p>
      <div class="pregunta anima-entrada">
        <h1 class="pregunta-texto">${escapar(p.texto)}</h1>
        <p class="pregunta-ayuda">${texto(TEXTOS.ayudaPregunta)}</p>
        <div class="opciones">
          ${p.opciones.map(o => `
            <button class="opcion" type="button" data-id="${o.id}" aria-pressed="${elegida === o.id}">
              ${o.emoji ? `<span class="opcion-emoji" aria-hidden="true">${o.emoji}</span>` : ''}
              <span>${escapar(o.texto)}</span>
            </button>`).join('')}
        </div>
      </div>
    </section>`);

  avanzando = false;
  const atras = app.querySelector('#atras');
  if (atras) atras.addEventListener('click', () => {
    if (avanzando) return;
    estado.indice = i - 1;
    pantallaPregunta();
  });

  app.querySelectorAll('.opcion').forEach(btn => btn.addEventListener('click', () => {
    if (avanzando) return;
    avanzando = true;
    estado.respuestas[p.id] = btn.dataset.id;
    app.querySelectorAll('.opcion').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    // El renglón se escribe antes de pasar a la siguiente.
    app.querySelector('#renglones').innerHTML = renglones(i + 1, i);
    setTimeout(() => {
      if (i + 1 < total) { estado.indice = i + 1; pantallaPregunta(); }
      else pantallaEnviando();
    }, reducirMovimiento ? 150 : 480);
  }));
}

/* ============ Cálculo de la carta ============ */
function calcularCarta() {
  // 1 punto por cada opción de las preguntas 2 a 5.
  const puntos = Object.fromEntries(Object.keys(SOLUCIONES).map(k => [k, 0]));
  PREGUNTAS.forEach(p => {
    const o = opcionDe(p.id);
    if (o && o.solucion) puntos[o.solucion] += 1;
  });
  // Solución 1: siempre la del sueño (pregunta 2).
  const primera = opcionDe('sueno').solucion;
  // Soluciones 2 y 3: más puntos sin contar la primera; empate y relleno por "orden".
  const resto = Object.keys(SOLUCIONES)
    .filter(k => k !== primera)
    .sort((a, b) => (puntos[b] - puntos[a]) || (SOLUCIONES[a].orden - SOLUCIONES[b].orden));
  const soluciones = [primera, resto[0], resto[1]];

  return {
    logro: opcionDe('logro').logro,
    sueno: opcionDe('sueno').lectura,
    reto3: opcionDe('tiempo').lectura,
    reto5: opcionDe('no_repetir').lectura,
    puntos,
    soluciones,
  };
}

/* ============ Google Sheets ============ */
// Cada carta crea una fila. Los eventos siguientes (abrir el formulario,
// compartir) actualizan esa misma fila usando el id de la sesión.
function enviarASheets(evento, extra = {}) {
  let datos = { evento, id: estado.id, fecha: new Date().toISOString(), ...extra };
  if (evento === 'carta') {
    const c = estado.carta;
    datos = {
      ...datos,
      nombre: estado.nombre,
      respuestas: Object.fromEntries(PREGUNTAS.map(p => [p.id, opcionDe(p.id).texto])),
      puntos: c.puntos,
      soluciones: c.soluciones.map(k => SOLUCIONES[k].nombre),
    };
  }
  if (!AJUSTES.sheetsUrl) {
    console.info('[Carta Dropi Claus] Sin URL de Google Sheets. Datos que se enviarían:', datos);
    return;
  }
  // text/plain + no-cors: el navegador no hace verificación previa de CORS
  // y Apps Script recibe el JSON en e.postData.contents.
  fetch(AJUSTES.sheetsUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(datos),
    keepalive: true,
  }).catch(err => console.warn('[Carta Dropi Claus] No se pudo guardar en Sheets:', err));
}

/* ============ 4 · Enviando ============ */
function pantallaEnviando() {
  estado.carta = calcularCarta();
  enviarASheets('carta');
  mostrar(`
    <section class="pantalla pantalla--enviando">
      <div class="sobre-escena" aria-hidden="true">
        <div class="sobre">
          <div class="sobre-fondo"></div>
          <div class="sobre-carta"><span></span><span></span><span></span><span></span></div>
          <div class="sobre-frente"></div>
          <div class="sobre-solapa"></div>
          <div class="sobre-sello"></div>
        </div>
      </div>
      <p class="enviando-texto">${texto(TEXTOS.enviando, { nombre: primerNombre() })}</p>
    </section>`, 'app--enviando');
  setTimeout(pantallaCarta, reducirMovimiento ? 700 : 2300);
}

/* ============ 5 · Carta ============ */
function htmlSolucion(k) {
  const s = SOLUCIONES[k];
  return `
    <li class="solucion">
      <img class="solucion-iso" src="${s.isotipo}" alt="">
      <div>
        <p class="solucion-titulo">${escapar(s.titulo)}</p>
        <p class="solucion-nombre">${escapar(s.nombre)}</p>
        <p class="solucion-texto">${escapar(s.texto)}</p>
      </div>
    </li>`;
}

function pantallaCarta() {
  const c = estado.carta;
  const nombre = primerNombre();
  mostrar(`
    <section class="pantalla pantalla--carta">
      <div class="barra barra--centrada"><img class="logo-barra" src="${IMG.logoStand}" alt="Stand de los Deseos by Dropi"></div>
      <h1 class="titulo titulo--carta anima-entrada">${texto(TEXTOS.cartaEncabezado)}</h1>
      <article class="papel papel--carta anima-carta">
        <p class="carta-saludo">${texto(TEXTOS.cartaSaludo, { nombre })}</p>
        <p>${escapar(c.logro)}</p>
        <p>${texto(TEXTOS.cartaSueno, { sueno: c.sueno, reto3: c.reto3, reto5: c.reto5 })}</p>
        <p>${texto(TEXTOS.cartaIntroSoluciones)}</p>
        <ul class="soluciones">${c.soluciones.map(htmlSolucion).join('')}</ul>
        <p>${texto(TEXTOS.cartaAnuncioRegalos)}</p>
        <p class="carta-cierre">${texto(TEXTOS.cartaCierre)}</p>
        <div class="firma">
          <p>${texto(TEXTOS.cartaDespedida)}</p>
          <img class="firma-logo" src="${IMG.logoClausFirma}" alt="Dropi Claus">
        </div>
        <img class="codi codi--carta" src="${IMG.codiCarta}" alt="">
      </article>
      <button class="btn btn--fijo" type="button" id="regalos">${texto(TEXTOS.cartaBoton)}</button>
    </section>`);
  app.querySelector('#regalos').addEventListener('click', pantallaRegalos);
}

/* ============ 6 · Regalos fijos ============ */
function pantallaRegalos() {
  mostrar(`
    <section class="pantalla pantalla--regalos">
      <div class="barra barra--centrada"><img class="logo-barra" src="${IMG.logoStand}" alt="Stand de los Deseos by Dropi"></div>
      <h1 class="titulo titulo--seccion">${texto(TEXTOS.regalosTitulo)}</h1>
      <p class="parrafo">${texto(TEXTOS.regalosTexto)}</p>
      <ol class="fijos">
        ${REGALOS_FIJOS.map(r => `
          <li class="fijo anima-entrada">
            <span class="fijo-emoji" aria-hidden="true">${r.emoji}</span>
            <div>
              <p class="fijo-titulo">${escapar(r.titulo)}</p>
              <p class="fijo-texto">${escapar(r.texto)}</p>
              ${r.letraPequena ? `<p class="fijo-letra">${escapar(r.letraPequena)}</p>` : ''}
            </div>
          </li>`).join('')}
      </ol>
      <button class="btn" type="button" id="quiero">${texto(TEXTOS.regalosBoton)}</button>
    </section>`);
  app.querySelector('#quiero').addEventListener('click', pantallaFormulario);
}

/* ============ 7 · ¿Dónde te dejo tus regalos? ============ */
// El formulario se abre con un enlace normal (target="_blank"): en los
// celulares es más confiable que window.open, que a veces se bloquea.
function enlaceFormulario(clase, contenido, id) {
  return `<a class="${clase}" id="${id}" href="${escapar(AJUSTES.formularioUrl)}" target="_blank" rel="noopener">${contenido}</a>`;
}

function pantallaFormulario() {
  mostrar(`
    <section class="pantalla pantalla--formulario">
      <div class="barra barra--centrada"><img class="logo-barra" src="${IMG.logoStand}" alt="Stand de los Deseos by Dropi"></div>
      <div class="grupo-centrado">
        <div class="saco" aria-hidden="true">🎁</div>
        <h1 class="titulo titulo--seccion">${texto(TEXTOS.formularioTitulo)}</h1>
        <p class="parrafo">${texto(TEXTOS.formularioTexto)}</p>
        <p class="error error--claro" id="error-formulario" role="alert"></p>
        ${AJUSTES.formularioUrl
          ? enlaceFormulario('btn', texto(TEXTOS.formularioBoton), 'enviar')
          : `<button class="btn" type="button" id="enviar">${texto(TEXTOS.formularioBoton)}</button>`}
      </div>
    </section>`);
  app.querySelector('#enviar').addEventListener('click', () => {
    if (!AJUSTES.formularioUrl) {
      app.querySelector('#error-formulario').textContent = TEXTOS.formularioFalta;
      return;
    }
    // El enlace abre el formulario en otra pestaña; aquí se pasa a la
    // confirmación después de un instante.
    enviarASheets('formulario');
    setTimeout(pantallaConfirmacion, 300);
  });
}

/* ============ 8 · Confirmación + compartir ============ */
function pantallaConfirmacion() {
  mostrar(`
    <section class="pantalla pantalla--confirmacion">
      <div class="barra barra--centrada"><img class="logo-barra" src="${IMG.logoStand}" alt="Stand de los Deseos by Dropi"></div>
      <div class="grupo-centrado">
        <img class="codi codi--confirmacion" src="${IMG.codiConfirmacion}" alt="">
        <h1 class="titulo titulo--seccion">${texto(TEXTOS.confirmacionTitulo)}</h1>
        <p class="parrafo">${texto(TEXTOS.confirmacionTexto)}</p>
        <p class="aviso" id="aviso" role="status"></p>
        <button class="btn" type="button" id="compartir">${texto(TEXTOS.confirmacionCompartir)}</button>
        ${AJUSTES.formularioUrl ? enlaceFormulario('enlace', texto(TEXTOS.confirmacionVolver), 'volver') : ''}
      </div>
    </section>`);
  const boton = app.querySelector('#compartir');
  const aviso = app.querySelector('#aviso');
  boton.addEventListener('click', async () => {
    boton.disabled = true;
    aviso.textContent = TEXTOS.compartirPreparando;
    try {
      const resultado = await compartirCarta();
      aviso.textContent = resultado === 'descargada' ? TEXTOS.compartirListo : '';
      enviarASheets('compartir');
    } catch (err) {
      if (err && err.name === 'AbortError') aviso.textContent = '';
      else { console.warn(err); aviso.textContent = TEXTOS.compartirError; }
    }
    boton.disabled = false;
  });
}

/* ============ Imagen 9:16 para historias ============ */
function cargarImagen(src) {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => mal(new Error('No cargó ' + src));
    img.src = src;
  });
}
// Parte un texto en líneas que caben en "ancho".
function lineas(ctx, t, ancho) {
  const palabras = t.split(/\s+/);
  const out = [];
  let linea = '';
  palabras.forEach(p => {
    const prueba = linea ? linea + ' ' + p : p;
    if (ctx.measureText(prueba).width > ancho && linea) { out.push(linea); linea = p; }
    else linea = prueba;
  });
  if (linea) out.push(linea);
  return out;
}
function rectRedondo(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function crearImagenCarta() {
  const W = 1080, H = 1920;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  await Promise.all([
    document.fonts.load('400 96px Anton'),
    document.fonts.load('400 34px Montserrat'),
    document.fonts.load('700 34px Montserrat'),
  ]).catch(() => {});
  const c = estado.carta;
  const [logoStand, firma, ...isos] = await Promise.all([
    cargarImagen(IMG.logoStand), cargarImagen(IMG.logoClausFirma),
    ...c.soluciones.map(k => cargarImagen(SOLUCIONES[k].isotipo)),
  ]);

  // Medidas: primero se calcula el alto del contenido para que el papel
  // quede justo y todo el bloque centrado en la imagen.
  const px = 90, pw = W - 180, pad = 64, iw = pw - pad * 2;
  const LH = 48, CAJA = 132, GAP_CAJA = 18;
  ctx.font = '400 33px Montserrat';
  const lineasLogro = lineas(ctx, c.logro, iw);
  const lineasSueno = lineas(ctx, `Para 2027 sueño con ${c.sueno}.`, iw);
  ctx.font = '700 33px Montserrat';
  const lineasTitulo = lineas(ctx, textoPlano(TEXTOS.imagenSoluciones), iw);
  const fw = 300, fh = fw * firma.height / firma.width;
  const altoPapel = pad + 40 + 40                // saludo
    + lineasLogro.length * LH + 18
    + lineasSueno.length * LH + 30
    + lineasTitulo.length * 40                  // título de las soluciones
    + c.soluciones.length * (CAJA + GAP_CAJA) + 20
    + 40 + fh + pad;                             // despedida y firma
  const lw = 400, lh = lw * logoStand.height / logoStand.width;
  ctx.font = '400 78px Anton';
  const pie = lineas(ctx, textoPlano(TEXTOS.imagenPie).toLocaleUpperCase('es'), W - 160);
  const altoPie = pie.length * 86;
  const total = lh + 60 + altoPapel + 70 + altoPie;
  let y0 = Math.max(70, (H - total) / 2);

  // Fondo naranja con damero.
  ctx.fillStyle = '#F44F0D';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.035)';
  for (let y = 0; y < H; y += 150) for (let x = 0; x < W; x += 150) {
    ctx.fillRect(x, y, 75, 75);
    ctx.fillRect(x + 75, y + 75, 75, 75);
  }

  // Logo del stand.
  ctx.drawImage(logoStand, (W - lw) / 2, y0, lw, lh);

  // Papel.
  const py = y0 + lh + 60;
  ctx.save();
  ctx.shadowColor = 'rgba(80,20,0,.35)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
  rectRedondo(ctx, px, py, pw, altoPapel, 36);
  ctx.fillStyle = '#FFF8EE'; ctx.fill();
  ctx.restore();

  const ix = px + pad;
  let y = py + pad + 40;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2B1810';
  ctx.font = '700 40px Montserrat';
  ctx.fillText(textoPlano(TEXTOS.cartaSaludo, { nombre: primerNombre() }), ix, y);
  y += 40 + LH;
  ctx.font = '400 33px Montserrat';
  lineasLogro.forEach(l => { ctx.fillText(l, ix, y); y += LH; });
  y += 18;
  lineasSueno.forEach(l => { ctx.fillText(l, ix, y); y += LH; });
  y += 30 - LH + 40;
  ctx.font = '700 33px Montserrat';
  lineasTitulo.forEach((l, n) => { ctx.fillText(l, ix, y); if (n < lineasTitulo.length - 1) y += 40; });
  y += 28;

  // Soluciones (no son regalos: los regalos son los fijos).
  c.soluciones.forEach((k, n) => {
    const s = SOLUCIONES[k];
    rectRedondo(ctx, ix, y, iw, CAJA, 24);
    ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.strokeStyle = 'rgba(237,111,29,.25)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.drawImage(isos[n], ix + 22, y + 22, 88, 88);
    ctx.fillStyle = '#2B1810';
    ctx.font = '700 31px Montserrat';
    ctx.fillText(s.titulo, ix + 134, y + 60, iw - 156);
    ctx.fillStyle = '#ED6F1D';
    ctx.font = '700 26px Montserrat';
    ctx.fillText(s.nombre, ix + 134, y + 98);
    y += CAJA + GAP_CAJA;
  });

  // Despedida y firma.
  y += 20 + 30;
  ctx.fillStyle = '#2B1810';
  ctx.font = '400 30px Montserrat';
  ctx.fillText(textoPlano(TEXTOS.cartaDespedida), ix, y);
  ctx.drawImage(firma, ix - 4, y + 16, fw, fh);

  // Pie.
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = '400 78px Anton';
  let yp = py + altoPapel + 70 + 70;
  pie.forEach(l => { ctx.fillText(l, W / 2, yp); yp += 86; });

  return new Promise((ok, mal) => cv.toBlob(b => (b ? ok(b) : mal(new Error('Sin imagen'))), 'image/png'));
}

async function compartirCarta() {
  const blob = await crearImagenCarta();
  const archivo = new File([blob], AJUSTES.nombreArchivoImagen, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
    await navigator.share({ files: [archivo], text: AJUSTES.textoCompartir });
    return 'compartida';
  }
  // Sin la opción de compartir del celular: se descarga la imagen.
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = AJUSTES.nombreArchivoImagen;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'descargada';
}

pantallaPortada();
