/* ============================================================
   CONFIGURACIÓN — Carta a Dropi Claus (Stand de los Deseos)
   Archivo: js/config.js — se carga ANTES que js/app.js.
   Todo lo editable está aquí: enlaces, imágenes, copys, preguntas,
   soluciones (regalos) y la plantilla de la carta.
   En los textos: **así** va en negrilla, \n es un salto de línea y
   {nombre} se reemplaza por el primer nombre de la persona.
   Las rutas de imágenes son relativas a index.html.
   ============================================================ */

/* ---- Enlaces ---- */
const AJUSTES = {
  // URL de la app web de Google Apps Script que guarda cada carta en el
  // Google Sheets (ver apps-script/Codigo.gs y el README). Mientras esté
  // vacía, no se envía nada: el JSON se ve en la consola del navegador.
  sheetsUrl: 'https://script.google.com/macros/s/AKfycbxJmq1IwRnu9DdYa2DH15tL8yzEmjLQpq_SNXxWomZuiSzSfBZcVNjojjMaobHt-ta2/exec',

  // Formulario del CRM. El botón "¡Los quiero!" de la pantalla de regalos
  // lo abre en otra pestaña. Si queda vacío, el botón avisa que falta el enlace.
  formularioUrl: 'https://link.dropi.co/widget/form/mwyuIyOecCFvGe86Cyp2?lc_qr_id=NVxuQloY6lh2',

  // Texto que acompaña la imagen al compartir la carta.
  textoCompartir: 'Le escribí a Dropi Claus en el Stand de los Deseos 🎅🧡',
  nombreArchivoImagen: 'mi-carta-a-dropi-claus.png',
};

/* ---- Imágenes ---- */
const IMG = {
  logoStand: 'media/Logo_Stand_Deseos.png',      // blanco, para el fondo naranja
  logoClausNaranja: 'media/Logo_Dropi_Claus_Naranja.png', // "Para: Dropi Claus", encabeza la carta que se escribe
  logoClausFirma: 'media/Logo_Dropi_Claus_Firma.png',     // "dropi Claus" sin "Para:", firma la respuesta
  logoClausBlanco: 'media/Logo_Dropi_Claus_Blanco.png',   // "dropi Claus" en blanco, título de la portada
  logoClausParaBlanco: 'media/Logo_Dropi_Claus.png',     // "Para: dropi Claus" en blanco, arriba de enviando
  // El isotipo gigante del fondo de la portada está en css/estilos.css
  // (media/Isotipo_Gigante.png).
  // Fondos ilustrados 9:16 (sin textos) que cubren toda la pantalla.
  fondoInstrucciones: 'media/Fondo_Saludo.webp',
  codiPreguntas: 'media/Codi_Chispitas.webp',      // dentro de la carta, en las preguntas
  codiCarta: 'media/Codi_Dropi_Claus.webp',          // firma de la carta de respuesta
  fondoRegalos: 'media/Fondo_Regalos.webp',
  fondoConfirmacion: 'media/Fondo_Confirmacion.webp',
  atras: 'media/Atras.svg',
};

/* ---- Copys de cada pantalla ---- */
const TEXTOS = {
  portadaTitulo: 'Carta a:',                       // va encima del logo "dropi Claus"
  portadaSubtitulo: 'Cuéntale tu sueño para 2027 y recibe tus regalos.',
  portadaCampo: '¿Cómo te llamas?',
  portadaPlaceholder: 'Tu nombre y apellido',
  portadaError: 'Dropi Claus necesita tu nombre para responderte.',
  portadaBoton: 'Empezar mi carta',

  instruccionesTitulo: '¡Hola, {nombre}!',
  // Cada \n es un salto de línea.
  instruccionesTexto: 'Dropi Claus ya tiene listo el papel.\nResponde 5 preguntas rápidas\ny te escribirá de vuelta con\n**tus regalos para 2027.**',
  instruccionesNota: 'Te toma menos de 1 minuto.',
  instruccionesBoton: 'Escribir mi carta',

  contador: 'Renglón {n} de {total}',
  cartaDe: 'De: {nombre}',                     // encabezado de la carta en las preguntas
  ayudaPregunta: 'Toca la opción que más se parezca a tu marca.',

  enviando: 'Enviando tu carta al Polo Naranja, {nombre}… ✉️',

  cartaEncabezado: 'Dropi Claus te respondió',
  cartaSaludo: 'Querido/a {nombre}:',
  cartaSueno: 'Para 2027 sueñas con **{sueno}**. Y te leí entre líneas: hoy lo que más tiempo te quita es **{reto3}** y no quieres volver a **{reto5}**.',
  cartaIntroSoluciones: 'Y te tengo una buena noticia: en Dropi ya está lo que tu marca necesita para lograrlo:',
  cartaAnuncioRegalos: 'Y como te portaste bien con tus clientes, también te traigo **3 regalos de Navidad**. Ábrelos con el botón de abajo.',
  cartaCierre: 'Este año tu marca no depende de la suerte.',
  cartaDespedida: 'Con cariño (y mucho naranja),',
  cartaBoton: '¡Quiero mis regalos!',

  regalosTitulo: 'Tus 3 regalos de',              // línea pequeña del título
  regalosTitulo2: 'Navidad',                        // línea grande del título
  regalosTexto: 'Por escribirle a Dropi Claus en el Stand de los Deseos, esto es para ti',
  // Texto debajo de los regalos, antes del botón que abre el formulario.
  regalosEntrega: 'Como en cada Navidad, los regalos llegan a casa. Déjanos tus datos y el equipo de Marcas te los entrega.',
  regalosBoton: 'Los quiero',
  formularioFalta: 'Todavía falta conectar el formulario. Avísale al equipo del stand.',

  confirmacionTitulo: '¡Tus regalos\nvan en camino!',
  confirmacionTexto: 'Completa el formulario y el equipo de Marcas te contactará. **¡Mientras tanto, comparte tu carta en historias!**',
  confirmacionCompartir: 'Compartir mi carta',
  confirmacionVolver: 'Abrir de nuevo el formulario',
  compartirPreparando: 'Preparando tu carta…',
  compartirListo: '¡Listo! Tu carta quedó guardada en tu celular.',
  compartirError: 'No pudimos crear la imagen. Toma una captura de pantalla de tu carta.',

  // Imagen para historias: título de la lista de soluciones y pie.
  imagenSoluciones: 'En Dropi está lo que mi marca necesita:',
  // Pie de la imagen para historias.
  imagenPie: 'Escríbele tú también en el Stand de los Deseos',
};

/* ---- Soluciones de Dropi que recomienda la carta ----
   No son regalos: los únicos regalos son los REGALOS_FIJOS.
   titulo: frase con la que se presenta la solución en la carta.
   orden: desempate y relleno cuando hay empate o faltan soluciones
   con puntos (1 = primero). */
const SOLUCIONES = {
  brands:   { orden: 1, nombre: 'Dropi Brands', titulo: 'Una bodega que trabaja por ti', isotipo: 'media/Isotipo_DropiBrands.svg',
              texto: 'Almacenamos, empacamos y despachamos tus pedidos, con 98 % de cobertura y entrega el mismo día en Cali, Bogotá y Medellín.' },
  chatea:   { orden: 2, nombre: 'Chatea Pro', titulo: 'Un vendedor que nunca duerme', isotipo: 'media/Isotipo_Chatea.webp',
              texto: 'Tu IA en WhatsApp responde, confirma pedidos y recupera carritos 24/7.' },
  confio:   { orden: 3, nombre: 'Confío Pagos', titulo: 'Ventas que sí llegan a tu bolsillo', isotipo: 'media/Isotipo_Confio.webp',
              texto: 'Tu cliente paga por anticipado con confianza y tú te olvidas del miedo a la devolución.' },
  dropipay: { orden: 4, nombre: 'DropiPay', titulo: 'Plata que llega a tiempo', isotipo: 'media/Isotipo_DropiPay.webp',
              texto: 'Recibe, paga y transfiere en tiempo real, con la liquidez para seguir creciendo.' },
  roax:     { orden: 5, nombre: 'ROAX', titulo: 'Anuncios con brújula', isotipo: 'media/Isotipo_Roax.webp',
              texto: 'Ves qué anuncio te deja plata de verdad y sabes cuál escalar y cuál apagar.' },
};

/* ---- Regalos (los únicos que se entregan; pantalla después de la carta) ----
   icono: 'envios', 'marcas' o 'ecosistema' (dibujos en app.js).
   destacado: texto grande opcional antes del título.
   tyc: nota mínima opcional al pie de la tarjeta (ej. 'Aplican TyC'). */
const REGALOS_FIJOS = [
  { icono: 'envios', destacado: '$100.000', titulo: 'para tus primeros envíos',
    texto: 'Actívate en Dropi en diciembre y estrena tu marca con envíos por nuestra cuenta.',
    letraPequena: '*Válido hasta el 15 de enero de 2027.',
    tyc: 'Aplican TyC' },
  { icono: 'marcas', titulo: 'Acompañamiento del equipo de Marcas',
    texto: 'Expertos de Dropi te acompañan para lanzar y hacer crecer tu marca.' },
  { icono: 'ecosistema', titulo: 'Un ecosistema 360 para tu negocio',
    texto: 'Logística, ventas, pagos y publicidad conectados en un solo lugar.' },
];

/* ---- Las 5 preguntas ----
   renglon: cómo empieza el renglón de la carta mientras se escribe
   (la respuesta se agrega en minúscula).
   Pregunta 1: cada opción trae su "logro" (frase de la carta). Las
   opciones van sin emoji.
   Preguntas 2 a 5: cada opción suma 1 punto a "solucion" (las 3 con
   más puntos se recomiendan en la carta).
   lectura: cómo se lee la opción dentro de la carta. */
const PREGUNTAS = [
  { id: 'logro', texto: 'Querido Dropi Claus, este 2026 mi marca…', renglon: 'Este 2026 mi marca',
    opciones: [
      { id: 'vendio',  texto: 'Vendió como nunca',
        logro: 'Este 2026 tu marca vendió como nunca. Eso no fue suerte: fue tu trabajo.' },
      { id: 'crecio',  texto: 'Creció paso a paso',
        logro: 'Este 2026 tu marca creció paso a paso, y cada paso cuenta.' },
      { id: 'arranco', texto: 'Apenas arrancó',
        logro: 'Este 2026 te atreviste a arrancar. Lo más difícil ya lo hiciste.' },
      { id: 'sueno',   texto: 'Todavía es un sueño',
        logro: 'Este 2026 sembraste la idea. En 2027 le toca salir al mundo.' },
    ] },

  { id: 'sueno', texto: 'Para 2027 sueño con…', renglon: 'Para 2027 sueño con',
    opciones: [
      { id: 'pais',     texto: 'Vender en todo el país',                 solucion: 'brands',   lectura: 'llevar tu marca a todo el país' },
      { id: 'whatsapp', texto: 'Vender más por WhatsApp y redes',        solucion: 'chatea',   lectura: 'vender más por WhatsApp y redes' },
      { id: 'anuncios', texto: 'Anuncios que sí vendan',                 solucion: 'roax',     lectura: 'anuncios que sí vendan' },
      { id: 'plata',    texto: 'Que la plata me rinda y llegue rápido',  solucion: 'dropipay', lectura: 'que tu plata rinda y llegue rápido' },
    ] },

  { id: 'tiempo', texto: 'Lo que más me quita tiempo es…', renglon: 'Lo que más me quita tiempo es',
    opciones: [
      { id: 'despachar', texto: 'Empacar y despachar pedidos',     solucion: 'brands',   lectura: 'empacar y despachar' },
      { id: 'responder', texto: 'Responder y confirmar pedidos',   solucion: 'chatea',   lectura: 'responder y confirmar pedidos' },
      { id: 'pagos',     texto: 'Esperar mis pagos y recaudos',    solucion: 'dropipay', lectura: 'esperar tus pagos' },
      { id: 'adivinar',  texto: 'Adivinar qué anuncio funciona',   solucion: 'roax',     lectura: 'adivinar qué anuncio funciona' },
    ] },

  { id: 'pago', texto: 'Mis clientes me pagan…', renglon: 'Mis clientes me pagan',
    opciones: [
      { id: 'contraentrega', texto: 'Casi todo contra entrega', solucion: 'confio' },
      { id: 'mitad',         texto: 'Mitad y mitad',            solucion: 'confio' },
      { id: 'anticipado',    texto: 'Casi todo por anticipado', solucion: 'dropipay' },
      { id: 'no_vendo',      texto: 'Aún no vendo',             solucion: 'brands' },
    ] },

  { id: 'no_repetir', texto: 'En 2027 no quiero repetir…', renglon: 'En 2027 no quiero repetir',
    opciones: [
      { id: 'devoluciones', texto: 'Devoluciones que se comen mi ganancia', solucion: 'confio',   lectura: 'perder ganancia en devoluciones' },
      { id: 'pauta',        texto: 'Pagar pauta a ciegas',                  solucion: 'roax',     lectura: 'pagar pauta a ciegas' },
      { id: 'clientes',     texto: 'Clientes esperando respuesta',          solucion: 'chatea',   lectura: 'dejar clientes esperando' },
      { id: 'sin_plata',    texto: 'Quedarme sin plata para invertir',      solucion: 'dropipay', lectura: 'quedarte sin plata para invertir' },
    ] },
];
