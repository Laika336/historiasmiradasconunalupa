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

const cd = document.getElementById('cd');
const ranura = document.getElementById('ranura');
const zonaCd = document.getElementById('zona-cd');

let controladorSpotify = null;

// Inicializar el reproductor de Spotify con tu canción
window.onSpotifyIframeApiReady = (IFrameAPI) => {
  const elemento = document.getElementById('embed-iframe');
  const opciones = {
    uri: 'spotify:track:21VzRF3Rwa1OGnTxKHQQy1',
    width: '100%',
    height: '80'
  };
  IFrameAPI.createController(elemento, opciones, (EmbedController) => {
    controladorSpotify = EmbedController;
  });
};

// Empezar a arrastrar el CD
cd.addEventListener('dragstart', (e) => {
  e.dataTransfer.setData('text/plain', 'cd');
  cd.classList.remove('girando');
});

// --- METER EL CD EN LA CAJA ---
ranura.addEventListener('dragover', (e) => {
  e.preventDefault();
  ranura.classList.add('encima');
});

ranura.addEventListener('dragleave', () => {
  ranura.classList.remove('encima');
});

ranura.addEventListener('drop', (e) => {
  e.preventDefault();
  ranura.classList.remove('encima');

  ranura.appendChild(cd);
  cd.classList.add('girando');

  // Reproducir en Spotify
  if (controladorSpotify) {
    controladorSpotify.play();
  }
});

// --- SACAR EL CD DE LA CAJA ---
zonaCd.addEventListener('dragover', (e) => {
  e.preventDefault();
});

zonaCd.addEventListener('drop', (e) => {
  e.preventDefault();

  zonaCd.appendChild(cd);
  cd.classList.remove('girando');

  // Pausar en Spotify
  if (controladorSpotify) {
    controladorSpotify.pause();
  }
});