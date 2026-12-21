// 1. Guardamos tu imagen amarilla en una "caja" llamada imagenAmarilla
const imagenAmarilla = document.getElementById("noticialibro1");

function lanzarSerpentinas(evento) {
  const posX = evento.touches ? evento.touches[0].clientX : evento.clientX;
  const posY = evento.touches ? evento.touches[0].clientY : evento.clientY;
  const colores = ["#ff0000", "#ffd700", "#00ccff", "#ff69b4", "#32cd32"];

  // Crea 30 serpentinas/papelitos de colores
  for (let i = 0; i < 30; i++) {
    const serpentina = document.createElement("div");
    
    // Forma y color de cada serpentina
    serpentina.style.position = "fixed";
    serpentina.style.left = posX + "px";
    serpentina.style.top = posY + "px";
    serpentina.style.width = "6px";
    serpentina.style.height = "16px";
    serpentina.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
    serpentina.style.borderRadius = "3px";
    serpentina.style.pointerEvents = "none";
    serpentina.style.zIndex = "9999";
    
    document.body.appendChild(serpentina);

    // Movimiento aleatorio hacia fuera y caída
    const destinoX = (Math.random() - 0.5) * 250;
    const destinoY = (Math.random() - 0.5) * 250 + 100;
    const giro = Math.random() * 720;

    serpentina.animate([
      { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
      { transform: `translate(${destinoX}px, ${destinoY}px) rotate(${giro}deg)`, opacity: 0 }
    ], {
      duration: 1000 + Math.random() * 500,
      easing: "ease-out"
    });

    // Borra la serpentina cuando termina de caer
    setTimeout(() => serpentina.remove(), 1500);
  }
}

// 3. Activamos el efecto tanto en PC (mouseenter) como en móvil (touchstart)
imagenAmarilla.addEventListener("mouseenter", lanzarSerpentinas);
imagenAmarilla.addEventListener("touchstart", lanzarSerpentinas);




const contenedorEstrellas = document.getElementById("estrellas-libro1");
const rellenoEstrellas = document.getElementById("estrellas-relleno");
const numeroNota = document.getElementById("numero-nota");
const mensajeVoto = document.getElementById("mensaje-voto");
const enlaceEmail = "TU_ENLACE_DE_FORMSPREE"; // 👈 Pon aquí tu enlace de Formspree

let votoGuardado = parseFloat(localStorage.getItem("voto_libro1")) || 0;

// Pinta las estrellas y actualiza el número de arriba
function actualizarVisual(nota) {
  const porcentaje = (nota / 5) * 100;
  rellenoEstrellas.style.width = porcentaje + "%";
  // Muestra el número con coma (ej: 4,25)
  numeroNota.textContent = nota.toFixed(2).replace(".", ",") + " / 5";
}

// Calcula la nota en pasos de 0.25 según dónde esté el ratón
function calcularNotaRaton(evento) {
  const rect = contenedorEstrellas.getBoundingClientRect();
  let posicion = (evento.clientX - rect.left) / rect.width;
  posicion = Math.max(0, Math.min(1, posicion)); // Limita entre 0 y 1
  const notaExacta = posicion * 5;
  // Redondea a cuartos (0.25, 0.50, 0.75, 1.00...)
  return Math.round(notaExacta * 4) / 4;
}

// Si ya había votado antes, muestra su nota guardada al entrar
if (votoGuardado > 0) {
  actualizarVisual(votoGuardado);
  mensajeVoto.textContent = `Tu valoración guardada: ${votoGuardado.toFixed(2).replace(".", ",")} (puedes cambiarla)`;
}

// Al mover el ratón por encima, previsualiza el número y el relleno
contenedorEstrellas.addEventListener("mousemove", (e) => {
  const notaPreview = calcularNotaRaton(e);
  actualizarVisual(notaPreview);
});

// Si saca el ratón sin hacer clic, vuelve a mostrar la nota que tenía guardada
contenedorEstrellas.addEventListener("mouseleave", () => {
  actualizarVisual(votoGuardado);
});

// Al hacer clic, guarda el voto y envía el correo
contenedorEstrellas.addEventListener("click", (e) => {
  const nuevoVoto = calcularNotaRaton(e);
  const notaTexto = nuevoVoto.toFixed(2).replace(".", ",");
  const esModificacion = votoGuardado > 0 ? `Sí (antes era ${votoGuardado.toFixed(2).replace(".", ",")})` : "No (primer voto)";

  votoGuardado = nuevoVoto;
  localStorage.setItem("voto_libro1", nuevoVoto);
  actualizarVisual(nuevoVoto);
  mensajeVoto.textContent = `¡Gracias! Has valorado con ${notaTexto} estrellas.`;

  fetch(enlaceEmail, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      Libro: "Libro 1",
      Puntuacion: notaTexto + " / 5 estrellas",
      Modificado: esModificacion
    })
  });
});






// 1. Conectamos con tu imagen usando su ID real: "dlazos"
const munequito = document.getElementById("dlazos");

// 2. Tus tres archivos exactos
const gifQuieto = "doñalazosperfil.gif";
const gifDerecha = "dñcamder.gif";
const gifIzquierda = "dñcamizq.gif";

let arrastrando = false;
let desfaseX = 0;
let desfaseY = 0;
let caminando = false;
let direccion = 1; // 1 = derecha, -1 = izquierda

munequito.addEventListener("dragstart", (e) => e.preventDefault());

munequito.addEventListener("dragstart", (e) => e.preventDefault());

// 👇 SUSTITUYE TODA LA PARTE 1 POR ESTO (desde aquí hasta antes de PARTE 2):
function empezarArrastre(clientX, clientY) {
  arrastrando = true;
  caminando = false;
  munequito.src = gifQuieto;
  const rect = munequito.getBoundingClientRect();
  desfaseX = clientX - rect.left;
  desfaseY = clientY - rect.top;
  munequito.style.bottom = "auto";
}

function moverMunequito(clientX, clientY) {
  if (!arrastrando) return;
  munequito.style.left = (clientX - desfaseX) + "px";
  munequito.style.top = (clientY - desfaseY) + "px";
}

// Ordenador (ratón)
munequito.addEventListener("mousedown", (e) => empezarArrastre(e.clientX, e.clientY));
document.addEventListener("mousemove", (e) => moverMunequito(e.clientX, e.clientY));
document.addEventListener("mouseup", () => { arrastrando = false; });

// Móvil (dedo)
munequito.addEventListener("touchstart", (e) => {
  empezarArrastre(e.touches[0].clientX, e.touches[0].clientY);
});
document.addEventListener("touchmove", (e) => {
  moverMunequito(e.touches[0].clientX, e.touches[0].clientY);
});
document.addEventListener("touchend", () => { arrastrando = false; });


// --- PARTE 2: DECIDIR CUÁNDO CAMINA Y CUÁNDO PARA ---
setInterval(() => {
  if (arrastrando) return;

  caminando = Math.random() > 0.5;

  if (caminando) {
    direccion = Math.random() > 0.5 ? 1 : -1;
    // Pone el GIF correspondiente según la dirección elegida
    munequito.src = direccion === 1 ? gifDerecha : gifIzquierda;
  } else {
    munequito.src = gifQuieto;
  }
}, 2500);

// --- PARTE 3: MOVERLO PASO A PASO POR LA PANTALLA ---
setInterval(() => {
  if (!caminando || arrastrando) return;

  let posX = munequito.offsetLeft + (2 * direccion);

  // Si toca el borde izquierdo, va a la derecha y cambia al GIF derecho
  if (posX <= 0) {
    posX = 0;
    direccion = 1;
    munequito.src = gifDerecha;
  } 
  // Si toca el borde derecho, va a la izquierda y cambia al GIF izquierdo
  else if (posX >= window.innerWidth - munequito.offsetWidth) {
    posX = window.innerWidth - munequito.offsetWidth;
    direccion = -1;
    munequito.src = gifIzquierda;
  }

  munequito.style.left = posX + "px";
}, 30);







// Busca todos los enlaces <a> de tu página
const enlaces = document.querySelectorAll("a");

enlaces.forEach(enlace => {
  enlace.addEventListener("click", function(evento) {
    const destino = this.href;

    // Solo aplica la animación si es un enlace a otra página de TU web
    // (ignora enlaces que abren pestañas nuevas o anclas #)
    if (destino && !this.target && !destino.includes("#")) {
      evento.preventDefault(); // Frena el salto brusco un instante
      document.body.classList.add("saliendo"); // Activa el desvanecimiento

      // Espera 0,4 segundos a que termine la animación y cambia de página
      setTimeout(() => {
        window.location.href = destino;
      }, 400);
    }
  });
});