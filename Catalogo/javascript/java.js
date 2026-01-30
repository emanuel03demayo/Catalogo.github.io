// 1. Lluvia de Corazones Dinámica
function crearCorazon() {
    const corazon = document.createElement('div');
    corazon.classList.add('corazon-flotante');
    
    // Iconos variados para la lluvia
    const iconos = ['❤️', '💖', '✨', '🌹', '💕'];
    corazon.innerText = iconos[Math.floor(Math.random() * iconos.length)];
    
    // Posición horizontal aleatoria
    corazon.style.left = Math.random() * 100 + "vw";
    
    // Tamaño y duración aleatoria para realismo
    const duracion = Math.random() * 3 + 2;
    corazon.style.animationDuration = duracion + "s";
    corazon.style.fontSize = Math.random() * 10 + 15 + "px";
    
    document.body.appendChild(corazon);

    // Eliminar el elemento después de que termine la animación
    setTimeout(() => {
        corazon.remove();
    }, duracion * 1000);
}

// Generar corazones cada 500ms
setInterval(crearCorazon, 500);

// 2. Efecto de "Click Amoroso"
document.addEventListener('click', (e) => {
    const chispa = document.createElement('span');
    chispa.innerText = '💘';
    chispa.style.position = 'absolute';
    chispa.style.left = e.pageX + 'px';
    chispa.style.top = e.pageY + 'px';
    chispa.style.pointerEvents = 'none';
    chispa.style.animation = 'flyUp 1s forwards';
    document.body.appendChild(chispa);
    
    setTimeout(() => chispa.remove(), 1000);
});
const summaries = document.querySelectorAll('summary');

summaries.forEach(s => {
    s.addEventListener('mouseenter', () => {
        s.dataset.original = s.innerText;
        s.innerText = "Ver con amor ❤️";
    });
    s.addEventListener('mouseleave', () => {
        s.innerText = s.dataset.original;
    });
});
// Aumentamos un poco la velocidad para que coincida con la energía de la canción
const velocidad = 100; // Antes era 150

function escribirTexto() {
    if (i < texto.length) {
        document.getElementById("titulo-escrito").innerHTML += texto.charAt(i);
        i++;
        setTimeout(escribirTexto, velocidad);
    }
}
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');
const bgMusic = document.getElementById('bg-music');

let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicIcon.innerText = '🎵';
        musicBtn.classList.remove('playing');
    } else {
        bgMusic.play();
        musicIcon.innerText = '❤️';
        musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// Opcional: Bajar el volumen para que no sea intrusivo
bgMusic.volume = 0.4;