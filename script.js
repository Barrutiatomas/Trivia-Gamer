// ==========================================================================
// CONFIGURACIÓN DE LA TRIVIA
// ==========================================================================

// 1. TUS PREGUNTAS (Aquí es donde tú vas a agregar o cambiar lo que quieras)
const misPreguntas = [
    {
        pregunta: "¿Cuál de estos personajes es el protagonista de The Legend of Zelda?",
        opciones: ["Zelda", "Link", "Ganon", "Mario"],
        correcta: 2 // <--- ¡Ahora sí! 2 significa la segunda opción.
    },
    {
        pregunta: "¿Qué consola es conocida por tener forma de cubo?",
        opciones: ["PlayStation 2", "Dreamcast", "Nintendo GameCube", "Xbox"],
        correcta: 3 // <--- 3 significa la tercera opción.
    },
    {
        pregunta: "¿En qué año se lanzó el juego Minecraft originalmente?",
        opciones: ["2009", "2011", "2015", "2005"],
        correcta: 1 // <--- 1 significa la primera opción.
    }
];

// Variables para controlar el estado del juego
let rankingData = [];
let preguntaActualIndex = 0;
let puntajeActual = 0;
let nombreJugador = "";

// 2. ELEMENTOS DEL HTML (Capturamos los contenedores)
const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaJuego = document.getElementById('pantalla-juego');
const btnComenzar = document.getElementById('btn-comenzar');
const inputNickname = document.getElementById('nickname');
const infoJugador = document.getElementById('info-jugador');
const infoPuntaje = document.getElementById('info-puntaje');
const textoPregunta = document.getElementById('texto-pregunta');
const contenedorOpciones = document.getElementById('contenedor-opciones');
const rankingBody = document.getElementById('ranking-body');

// ==========================================================================
// LÓGICA DEL JUEGO
// ==========================================================================

// Función para mostrar una pregunta en pantalla
function cargarPregunta() {
    // Limpiamos los botones de la pregunta anterior
    contenedorOpciones.innerHTML = '';

    // Si ya respondimos todas las preguntas, el juego termina
    if (preguntaActualIndex >= misPreguntas.length) {
        finalizarJuego();
        return;
    }

    // Obtenemos los datos de la pregunta actual
    const datosPregunta = misPreguntas[preguntaActualIndex];
    
    // Cambiamos el texto del H2 por la pregunta real
    textoPregunta.textContent = datosPregunta.pregunta;

    // Creamos los botones para cada opción dinámicamente
    datosPregunta.opciones.forEach((opcion, index) => {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'btn-opcion';
        boton.textContent = opcion;
        
        // Al hacer clic en una opción, verificamos si es la correcta
        boton.addEventListener('click', () => verificarRespuesta(index));
        
        contenedorOpciones.appendChild(boton);
    });
}

// Función para verificar si el usuario acertó
function verificarRespuesta(indiceSeleccionado) {
    const datosPregunta = misPreguntas[preguntaActualIndex];

    // Convertimos el índice de la PC (0,1,2,3) a formato humano (1,2,3,4) sumándole 1
    const opcionHumanaSeleccionada = indiceSeleccionado + 1;

    if (opcionHumanaSeleccionada === datosPregunta.correcta) {
        puntajeActual += 500; 
        infoPuntaje.textContent = `Puntos: ${puntajeActual}`;
        alert("¡Correcto! +500 pts");
    } else {
        // Aquí también ajustamos el mensaje para que muestre la respuesta correcta real
        alert(`Incorrecto. La respuesta era la opción número ${datosPregunta.correcta}`);
    }

    preguntaActualIndex++;
    cargarPregunta();
}

// Función para cuando el jugador termina la trivia
function finalizarJuego() {
    alert(`¡Trivia terminada! Conseguiste un total de ${puntajeActual} puntos.`);
    
    // Guardamos al jugador en el ranking definitivo
    rankingData.push({ name: nombreJugador, score: puntajeActual });
    actualizarTablaRanking();

    // Reiniciamos variables para la próxima partida
    preguntaActualIndex = 0;
    puntajeActual = 0;
    infoPuntaje.textContent = `Puntos: 0`;

    // Volvemos a la pantalla de inicio
    pantallaJuego.classList.add('oculto');
    pantallaInicio.classList.remove('oculto');
}

// ==========================================================================
// INTERFACES SECUNDARIAS (Inicio y Ranking)
// ==========================================================================

// Iniciar Partida al hacer clic
btnComenzar.addEventListener('click', () => {
    nombreJugador = inputNickname.value.trim();
    
    if (nombreJugador === '') {
        alert('Por favor, escribe un Nickname antes de jugar.');
        return;
    }

    infoJugador.textContent = `Jugador: ${nombreJugador}`;

    // Cambiamos de pantalla
    pantallaInicio.classList.add('oculto');
    pantallaJuego.classList.remove('oculto');

    // ¡Arrancamos la primera pregunta!
    cargarPregunta();
});

// Actualizar la tabla visual del ranking
function actualizarTablaRanking() {
    rankingBody.innerHTML = '';

    if (rankingData.length === 0) {
        rankingBody.innerHTML = `<tr><td colspan="3" style="text-align:center; color:#94a3b8;">Nadie ha jugado aún. ¡Sé el primero!</td></tr>`;
        return;
    }

    // Ordenar ranking de mayor a menor
    rankingData.sort((a, b) => b.score - a.score);

    rankingData.forEach((jugador, indice) => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${indice + 1}°</td>
            <td>${jugador.name}</td>
            <td>${jugador.score} pts</td>
        `;
        rankingBody.appendChild(fila);
    });
}

// Inicializar tabla vacía al cargar
actualizarTablaRanking();

// Estética de pestañas del ranking
const tabTop = document.getElementById('tab-top');
const tabGeneral = document.getElementById('tab-general');

function alternarPestanas(activa, inactiva) {
    activa.classList.add('active');
    activa.classList.remove('btn-secondary');
    inactiva.classList.remove('active');
    inactiva.classList.add('btn-secondary');
}

// ==========================================================================
// CONTROL DE ADMINISTRADOR: LIMPIAR RANKING
// ==========================================================================

const btnLimpiar = document.getElementById('btn-limpiar');

// Tu contraseña secreta (Cámbiala por la que tú quieras)
const CONTRASENA_SECRETA = "admin123"; 

btnLimpiar.addEventListener('click', () => {
    // Le pedimos la clave al usuario mediante una ventana flotante
    const claveIngresada = prompt("Controles de Desarrollador: Ingresa la contraseña para borrar el ranking:");

    // Si cancela la ventana o la deja vacía, no hacemos nada
    if (claveIngresada === null) return;

    // Verificamos si la contraseña es correcta
    if (claveIngresada === CONTRASENA_SECRETA) {
        // Vaciamos el arreglo de datos
        rankingData = [];
        
        // Volvemos a pintar la tabla (que ahora mostrará el mensaje de "vacía")
        actualizarTablaRanking();
        
        alert("🚨 El ranking ha sido vaciado con éxito.");
    } else {
        alert("❌ Contraseña incorrecta. Acceso denegado.");
    }
});

tabTop.addEventListener('click', () => alternarPestanas(tabTop, tabGeneral));
tabGeneral.addEventListener('click', () => alternarPestanas(tabGeneral, tabTop));