# 🧩 Sudoku Web Pro

**Sudoku Web Pro** es una aplicación web interactiva y responsiva para jugar al clásico rompecabezas numérico. Desarrollada completamente desde cero utilizando Vanilla JavaScript, se centra en ofrecer una experiencia de usuario limpia, un desafío mental escalable y un sistema gamificado de recompensas para mantener la motivación del jugador.

---

## 🚀 Características Principales

* **Generación Dinámica (Algoritmo de Backtracking):** Los tableros no están pre-programados. El juego genera un tablero válido de 9x9 en tiempo real y remueve dinámicamente las celdas según la dificultad elegida.
* **Validación en Tiempo Real:** El sistema detecta inmediatamente cuando el jugador ingresa un número incorrecto, resaltando la celda en rojo (`error state`).
* **Cuatro Niveles de Dificultad:** Selector integrado para ajustar el reto: *Fácil*, *Medio*, *Difícil* y *Experto*.
* **Teclado Virtual (Numpad):** Optimizado para dispositivos móviles. Se ha deshabilitado el teclado táctil nativo del celular (`inputmode="none"`) para forzar el uso de una botonera elegante e integrada en la interfaz, evitando saltos molestos en la pantalla.
* **Sistema Anti-Trampas y Pausa:** Incluye un cronómetro para medir el rendimiento. Si el jugador presiona "Pausar", el tablero se bloquea y los números se ocultan visualmente, impidiendo que resuelva el puzzle mientras el tiempo está detenido.

---

## 🎁 Sistema de Recompensas Modular

Para fomentar la constancia, el juego cuenta con un contador de victorias por sesión. **Cada 3 victorias**, el jugador es recompensado con un pop-up animado que muestra contenido de valor:

* **Citas Motivacionales:** Frases célebres de personajes históricos.
* **Poemas Clásicos:** Fragmentos poéticos, incluyendo traducciones (Inglés/Español) para obras internacionales.

*Nota: Las recompensas están extraídas del núcleo del juego y ubicadas en un archivo externo (`recompensas.js`), facilitando la adición de nuevo contenido sin tocar la lógica principal de la aplicación.*

---

## 🛠️ Detalles Técnicos

- **Arquitectura:** Separación limpia de responsabilidades (HTML, CSS, JS modularizado).
- **Tecnologías:** HTML5, CSS3 (Variables, Grid, Flexbox), Vanilla JavaScript (ES6+).
- **Diseño:** 100% Responsivo, estilo moderno y minimalista, paleta de colores cuidada y retroalimentación visual inmediata.
- **Cero Dependencias:** No requiere frameworks como React o Angular, ni librerías externas. Ligero y veloz.

---

## ⚙️ Cómo jugar (Instalación)

Dado que el proyecto utiliza exclusivamente tecnologías nativas del navegador, no requiere ningún proceso de compilación ni instalación de servidores:

1. Clona este repositorio o descarga los archivos.
2. Abre el archivo `index.html` en cualquier navegador web moderno (Google Chrome, Safari, Firefox, Edge).
3. ¡Disfruta el juego!

---

## 📂 Estructura del Proyecto

```text
📁 SudokuWeb
├── 📄 index.html       # Estructura principal de la interfaz
├── 📄 style.css        # Estilos, animaciones y diseño responsivo
├── 📄 script.js        # Lógica del juego, generación de tableros y eventos
├── 📄 recompensas.js   # Base de datos modular de citas y poemas
└── 📄 README.md        # Documentación del proyecto
```

---
*Desarrollado para mantener la mente activa y demostrar el poder de Vanilla JavaScript.*