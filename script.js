/**
 * =========================================================
 * SUDOKU WEB - LÓGICA Y SISTEMA DE RECOMPENSAS
 * =========================================================
 */

// Configuración de Dificultades (Cantidad de celdas vacías)
const DIFICULTADES = {
    easy: 30,
    medium: 40,
    hard: 50,
    expert: 60
};

// --- ESTADO DEL JUEGO ---
let boardSolution = [];
let currentPuzzle = [];
let sessionWins = 0;
let selectedCell = null;
let timerInterval = null;
let secondsElapsed = 0;
let isPaused = false;
let isGameWon = false;

// --- ELEMENTOS DEL DOM ---
const boardDiv = document.getElementById('sudoku-board');
const winsCounter = document.getElementById('wins-counter');
const difficultySelect = document.getElementById('difficulty');
const modal = document.getElementById('reward-modal');
const timerDisplay = document.getElementById('timer-display');
const btnPause = document.getElementById('btn-pause');

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    iniciarNuevoJuego();
    
    document.getElementById('btn-new-game').addEventListener('click', iniciarNuevoJuego);
    document.getElementById('btn-restart').addEventListener('click', reiniciarTablero);
    document.getElementById('btn-verify').addEventListener('click', verificarTablero);
    btnPause.addEventListener('click', togglePause);
    
    // Modal controls
    document.getElementById('btn-close-modal').addEventListener('click', cerrarModal);
    document.getElementById('btn-continue').addEventListener('click', () => {
        cerrarModal();
        iniciarNuevoJuego();
    });
    
    // Controles de la botonera (Numpad)
    document.querySelectorAll('.num-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (selectedCell && !selectedCell.readOnly && !isPaused) {
                selectedCell.value = btn.dataset.val;
                manejarInput({ target: selectedCell });
            }
        });
    });
});

// --- LÓGICA DE GENERACIÓN DEL SUDOKU (Backtracking) ---

function crearTableroVacio() {
    return Array.from({ length: 9 }, () => Array(9).fill(0));
}

function mezclarArreglo(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function esValido(tablero, fila, col, num) {
    for (let x = 0; x < 9; x++) {
        if (tablero[fila][x] === num) return false;
        if (tablero[x][col] === num) return false;
    }
    const inicioFila = fila - fila % 3;
    const inicioCol = col - col % 3;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (tablero[i + inicioFila][j + inicioCol] === num) return false;
        }
    }
    return true;
}

function resolverSudoku(tablero) {
    for (let fila = 0; fila < 9; fila++) {
        for (let col = 0; col < 9; col++) {
            if (tablero[fila][col] === 0) {
                let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
                mezclarArreglo(numeros); // Aleatoriedad para generar tableros distintos
                
                for (let num of numeros) {
                    if (esValido(tablero, fila, col, num)) {
                        tablero[fila][col] = num;
                        if (resolverSudoku(tablero)) return true;
                        tablero[fila][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true; // Resuelto
}

function generarPuzzle(dificultad) {
    let tableroLleno = crearTableroVacio();
    resolverSudoku(tableroLleno);
    
    // Clonar para la solución
    boardSolution = tableroLleno.map(fila => [...fila]);
    
    // Clonar para vaciar casillas
    let puzzle = tableroLleno.map(fila => [...fila]);
    let celdasARemover = DIFICULTADES[dificultad];
    
    while (celdasARemover > 0) {
        let fila = Math.floor(Math.random() * 9);
        let col = Math.floor(Math.random() * 9);
        if (puzzle[fila][col] !== 0) {
            puzzle[fila][col] = 0;
            celdasARemover--;
        }
    }
    return puzzle;
}

// --- CRONÓMETRO ---
function startTimer() {
    clearInterval(timerInterval);
    secondsElapsed = 0;
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        secondsElapsed++;
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(secondsElapsed / 60);
    const seconds = secondsElapsed % 60;
    timerDisplay.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function togglePause() {
    isPaused = !isPaused;
    
    if (isPaused) {
        clearInterval(timerInterval);
        btnPause.innerText = 'Reanudar';
        boardDiv.classList.add('paused');
        
        // Deseleccionar celda para evitar inserciones
        if (selectedCell) {
            selectedCell.classList.remove('selected');
            selectedCell = null;
        }
    } else {
        timerInterval = setInterval(() => {
            secondsElapsed++;
            updateTimerDisplay();
        }, 1000);
        btnPause.innerText = 'Pausar';
        boardDiv.classList.remove('paused');
    }
}

// --- RENDERIZADO E INTERFAZ DE USUARIO ---

function iniciarNuevoJuego() {
    reiniciarEstadoPausa();
    isGameWon = false;
    const dificultadSeleccionada = difficultySelect.value;
    currentPuzzle = generarPuzzle(dificultadSeleccionada);
    renderizarTablero(currentPuzzle);
    startTimer();
}

function reiniciarEstadoPausa() {
    isPaused = false;
    btnPause.disabled = false;
    btnPause.innerText = 'Pausar';
    boardDiv.classList.remove('paused');
}

function renderizarTablero(puzzle) {
    boardDiv.innerHTML = '';
    selectedCell = null; // Reiniciar referencia
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            let input = document.createElement('input');
            input.type = 'number';
            input.min = 1;
            input.max = 9;
            input.className = 'cell';
            input.dataset.row = r;
            input.dataset.col = c;
            input.setAttribute('inputmode', 'none');
            
            // Estilos de bordes gruesos para las regiones de 3x3
            if (c % 3 === 2 && c !== 8) input.classList.add('border-right');
            if (r % 3 === 2 && r !== 8) input.classList.add('border-bottom');
            
            if (puzzle[r][c] !== 0) {
                input.value = puzzle[r][c];
                input.readOnly = true;
                input.classList.add('readonly');
            } else {
                input.addEventListener('input', manejarInput);
            }
            
            // Rastrear la celda seleccionada para la botonera virtual
            input.addEventListener('focus', (e) => {
                document.querySelectorAll('.cell').forEach(celda => celda.classList.remove('selected'));
                e.target.classList.add('selected');
                selectedCell = e.target;
            });
            
            boardDiv.appendChild(input);
        }
    }
}

function manejarInput(e) {
    const celda = e.target;
    let valor = parseInt(celda.value);
    const r = parseInt(celda.dataset.row);
    const c = parseInt(celda.dataset.col);
    
    // Limpiar si no es un número válido de 1 al 9
    if (isNaN(valor) || valor < 1 || valor > 9) {
        celda.value = '';
        celda.classList.remove('error');
        return;
    }
    
    // Validación automática de errores en tiempo real
    if (valor !== boardSolution[r][c]) {
        celda.classList.add('error');
    } else {
        celda.classList.remove('error');
        verificarVictoria();
    }
}

function reiniciarTablero() {
    const celdas = document.querySelectorAll('.cell');
    celdas.forEach(celda => {
        if (!celda.readOnly) {
            celda.value = '';
            celda.classList.remove('error');
        }
    });
}

function verificarTablero() {
    let todoCorrecto = true;
    const celdas = document.querySelectorAll('.cell');
    celdas.forEach(celda => {
        if (!celda.readOnly && celda.value !== '') {
            const r = parseInt(celda.dataset.row);
            const c = parseInt(celda.dataset.col);
            if (parseInt(celda.value) !== boardSolution[r][c]) {
                celda.classList.add('error');
                todoCorrecto = false;
            } else {
                celda.classList.remove('error');
            }
        }
    });
    
    if (todoCorrecto) {
        verificarVictoria();
    }
}

function verificarVictoria() {
    // Si el juego ya fue ganado, evitamos que se sumen más victorias
    if (isGameWon) return;

    const celdas = document.querySelectorAll('.cell');
    for (let celda of celdas) {
        // Si hay celdas vacías o con error, no ha ganado aún
        if (celda.value === '' || celda.classList.contains('error')) return;
    }
    
    // Si llega aquí, ¡tablero completado con éxito!
    isGameWon = true;
    sessionWins++;
    winsCounter.innerText = sessionWins;
    
    // Detener el cronómetro
    clearInterval(timerInterval);
    btnPause.disabled = true; // Deshabilitar pausa si ya ganó
    
    // Desactivar celdas temporales para evitar reingresos rápidos
    celdas.forEach(c => c.readOnly = true);
    
    // Evaluar Recompensa Modular (Cada 3 victorias)
    if (sessionWins % 3 === 0) {
        mostrarRecompensa();
    } else {
        // Alert simple mostrando también el tiempo logrado
        setTimeout(() => alert(`¡Excelente! Has resuelto este Sudoku en ${timerDisplay.innerText}.`), 100);
    }
}

// --- SISTEMA DE RECOMPENSAS Y MODAL ---

function mostrarRecompensa() {
    const categorias = Object.keys(recompensas);
    const categoriaSeleccionada = categorias[Math.floor(Math.random() * categorias.length)];
    const itemAleatorio = recompensas[categoriaSeleccionada][Math.floor(Math.random() * recompensas[categoriaSeleccionada].length)];
    
    const contenedorRecompensa = document.getElementById('reward-container');
    
    if (typeof itemAleatorio === 'string') {
        contenedorRecompensa.innerHTML = `<p>"${itemAleatorio}"</p>`;
    } else {
        // Formato para poemas (Inglés y/o Español)
        if (itemAleatorio.en) {
            contenedorRecompensa.innerHTML = `
                <p style="color: #6b7280; margin-bottom: 8px;"><strong>ENG:</strong> ${itemAleatorio.en.replace(/\n/g, '<br>')}</p>
                <p><strong>ESP:</strong> ${itemAleatorio.es.replace(/\n/g, '<br>')}</p>
            `;
        } else {
            contenedorRecompensa.innerHTML = `<p>${itemAleatorio.es.replace(/\n/g, '<br>')}</p>`;
        }
    }
    
    // Mostrar el modal con una leve transición
    setTimeout(() => {
        modal.classList.add('show');
    }, 300);
}

function cerrarModal() {
    modal.classList.remove('show');
}