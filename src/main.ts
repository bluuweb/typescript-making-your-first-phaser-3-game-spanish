// Importamos la función que inicializa nuestro juego de Phaser
import StartGame from "./game/main";

// Esperamos a que el DOM esté completamente cargado antes de inicializar el juego
// Esto es importante para asegurar que todos los elementos HTML estén disponibles
document.addEventListener("DOMContentLoaded", () => {
  // Iniciamos el juego y lo vinculamos al elemento HTML con id 'game-container'
  // Este elemento debe existir en el archivo index.html
  StartGame("game-container");
});
