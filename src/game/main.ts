// Importamos las clases principales de Phaser que necesitamos
import Phaser, { Game, Scale, Types } from "phaser";
// Importamos nuestra escena principal del juego
import { MainGameScene } from "./scenes/main-game-scene";

/**
 * CONFIGURACIÓN PRINCIPAL DEL JUEGO
 * Este objeto define todas las propiedades básicas de nuestro juego de Phaser
 * Más información en: https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
 */
const config: Types.Core.GameConfig = {
  // Tipo de renderizado: AUTO deja que Phaser elija el mejor (WebGL o Canvas)
  type: Phaser.AUTO,

  // Dimensiones del canvas del juego en píxeles
  width: 800,
  height: 600,

  // ID del elemento HTML donde se insertará el juego
  parent: "game-container",

  // Color de fondo del juego (formato hexadecimal)
  backgroundColor: "#028af8",

  // Configuración de escalado para diferentes tamaños de pantalla
  scale: {
    // FIT: Escala el juego para que quepa en el contenedor manteniendo la proporción
    mode: Scale.FIT,
    // Centra el juego tanto horizontal como verticalmente
    autoCenter: Scale.CENTER_BOTH,
  },

  // Array de escenas que utilizará el juego (en orden de carga)
  scene: [MainGameScene],

  // Configuración del motor de físicas
  physics: {
    // Utilizamos el motor de físicas "arcade" (simple y eficiente)
    default: "arcade",
    arcade: {
      // Gravedad que afecta a todos los objetos físicos
      gravity: { x: 0, y: 300 }, // Solo gravedad hacia abajo
      // Activa las líneas de debug para ver colisiones y límites
      debug: true,
    },
  },
};

/**
 * FUNCIÓN DE INICIALIZACIÓN DEL JUEGO
 * Esta función crea una nueva instancia del juego con la configuración definida
 * @param parent - ID del elemento HTML donde se montará el juego
 * @returns Nueva instancia del juego de Phaser
 */
const StartGame = (parent: string) => {
  // Creamos y retornamos una nueva instancia del juego
  // Fusionamos la configuración base con el parent específico
  return new Game({ ...config, parent });
};

// Exportamos la función para poder usarla desde otros archivos
export default StartGame;
