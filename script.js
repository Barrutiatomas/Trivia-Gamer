// 1. Elementos de la Interfaz
const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaJuego = document.getElementById('pantalla-juego');

// Botones e Inputs
const btnComenzar = document.getElementById('btn-comenzar');
const inputNickname = document.getElementById('nickname');
const infoJugador = document.getElementById('info-jugador');

// 2. Lógica para empezar el juego
btnComenzar.addEventListener('click', () => {
    const nick = inputNickname.value.trim();
    
    if (nick === '') {
        alert('Por favor, escribe un Nickname antes de jugar.');
        return;
    }

    // Actualizamos el nombre en la pantalla de juego
    infoJugador.textContent = `Jugador: ${nick}`;

    // CAMBIO DE PANTALLA: Ocultamos inicio y mostramos juego
    pantallaInicio.classList.add('oculto');
    pantallaJuego.classList.remove('oculto');

    // === AQUÍ PUEDES LLAMAR A TU FUNCIÓN PARA CARGAR PREGUNTAS ===
    console.log("El juego ha comenzado para: " + nick);
});


// 3. Comportamiento de pestañas estéticas (Top / General)
const tabTop = document.getElementById('tab-top');
const tabGeneral = document.getElementById('tab-general');

function alternarPestanas(activa, inactiva) {
    activa.classList.add('active');
    activa.classList.remove('btn-secondary');
    inactiva.classList.remove('active');
    inactiva.classList.add('btn-secondary');
}

tabTop.addEventListener('click', () => alternarPestanas(tabTop, tabGeneral));
tabGeneral.addEventListener('click', () => alternarPestanas(tabGeneral, tabTop));