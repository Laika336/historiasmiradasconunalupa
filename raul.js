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