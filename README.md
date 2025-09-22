# 🎮 Tutorial de Phaser 3 - Guía de Aprendizaje

Este proyecto es un juego completo desarrollado con **Phaser 3** que te ayudará a aprender los conceptos fundamentales del desarrollo de videojuegos web.

## 🎯 ¿Qué aprenderás?

- Configuración básica de Phaser 3
- Manejo de escenas y assets
- Sistema de físicas Arcade
- Controles de teclado y entrada del usuario
- Animaciones de sprites
- Detección de colisiones
- Sistema de puntuación
- Mecánicas básicas de gameplay

## 📁 Estructura del Proyecto

```
src/
├── main.ts                    # Punto de entrada de la aplicación
├── game/
│   ├── main.ts               # Configuración principal del juego
│   └── scenes/
│       └── main-game-scene.ts # Escena principal del juego
```

## 🛠️ Comandos Útiles

| Comando         | Descripción                        |
| --------------- | ---------------------------------- |
| `npm install`   | Instalar dependencias del proyecto |
| `npm run dev`   | Iniciar servidor de desarrollo     |
| `npm run build` | Crear build de producción          |

## 🔧 Conceptos Clave de Phaser 3

| `public/style.css` | Global layout styles. |
| `src/main.ts` | Application bootstrap. |
| `src/game` | Folder containing the game code. |
| `src/game/main.ts` | Game entry point: configures and starts the game. |
| `src/game/scenes` | Folder with all Phaser game scenes. |

## Handling Assets

Vite supports loading assets via JavaScript module `import` statements.

This template provides support for both embedding assets and also loading them from a static folder. To embed an asset, you can import it at the top of the JavaScript file you are using it in:

### 1. **Game Config** (Configuración del Juego)

La configuración define las propiedades básicas de tu juego:

```typescript
const config: Types.Core.GameConfig = {
  type: Phaser.AUTO, // Renderizado automático (WebGL/Canvas)
  width: 800, // Ancho del canvas
  height: 600, // Alto del canvas
  parent: "game-container", // Elemento HTML contenedor
  backgroundColor: "#028af8", // Color de fondo
  scene: [MainGameScene], // Escenas del juego
  physics: {
    // Motor de físicas
    default: "arcade",
    arcade: {
      gravity: { x: 0, y: 300 },
      debug: true,
    },
  },
};
```

**Conceptos importantes:**

- **type**: Determina cómo se renderiza el juego (WebGL es más rápido)
- **scale**: Controla cómo se adapta el juego a diferentes tamaños de pantalla
- **physics**: Define qué motor de físicas usar y su configuración

### 2. **Scenes** (Escenas)

Una escena representa un estado o pantalla del juego (menú, gameplay, game over).

#### Métodos principales de una escena:

- **`constructor()`**: Se ejecuta al crear la escena
- **`preload()`**: Carga todos los assets necesarios
- **`create()`**: Inicializa objetos y configura la escena
- **`update()`**: Se ejecuta cada frame para lógica continua

```typescript
export class MainGameScene extends Scene {
  constructor() {
    super("Game"); // Nombre de la escena
  }

  preload() {
    // Cargar imágenes, sonidos, etc.
  }

  create() {
    // Crear objetos, configurar físicas, etc.
  }

  update() {
    // Lógica que se ejecuta cada frame
  }
}
```

### 3. **Assets** (Recursos)

Los assets son todos los recursos multimedia del juego:

```typescript
// Imágenes simples
this.load.image("sky", "sky.png");

// Spritesheets (para animaciones)
this.load.spritesheet("dude", "dude.png", {
  frameWidth: 32,
  frameHeight: 48,
});
```

**Tipos de assets:**

- **image**: Imágenes estáticas
- **spritesheet**: Imágenes con múltiples frames para animación
- **audio**: Sonidos y música
- **json**: Datos estructurados

### 4. **Physics** (Físicas)

Phaser 3 incluye varios motores de físicas. En este tutorial usamos **Arcade Physics**:

```typescript
// Grupo estático (no se mueve, otros objetos colisionan)
this.platforms = this.physics.add.staticGroup();

// Sprite con físicas dinámicas
this.player = this.physics.add.sprite(100, 450, "dude");

// Configurar propiedades físicas
this.player.setBounce(0.2); // Rebote
this.player.setCollideWorldBounds(true); // No salir del mundo
```

#### Tipos de grupos físicos:

- **StaticGroup**: Objetos inmóviles (plataformas, paredes)
- **Group**: Objetos que pueden moverse y tener físicas
- **Sprite**: Objeto individual con físicas

#### Tipos de detección:

- **Collider**: Colisión física real (objetos rebotan/se detienen)
- **Overlap**: Detección de superposición (objetos se atraviesan)

### 5. **Animations** (Animaciones)

Las animaciones se crean usando frames de un spritesheet:

```typescript
this.anims.create({
  key: "left", // Nombre de la animación
  frames: this.anims.generateFrameNumbers(
    "dude", // Sprite a usar
    { start: 0, end: 3 }
  ), // Frames del 0 al 3
  frameRate: 10, // Velocidad (FPS)
  repeat: -1, // -1 = infinito
});

// Reproducir animación
this.player.anims.play("left", true);
```

### 6. **Input** (Entrada del Usuario)

Phaser maneja diferentes tipos de entrada:

```typescript
// Teclas de cursor estándar
this.cursors = this.input.keyboard.createCursorKeys();

// Teclas individuales
this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);

// Verificar si está presionada
if (this.cursors.left.isDown) {
  // Hacer algo
}
```

### 7. **Game Objects** (Objetos del Juego)

#### Tipos principales:

- **Image**: Imagen estática
- **Sprite**: Imagen que puede tener animaciones
- **Text**: Texto renderizado
- **Graphics**: Formas dibujadas por código

```typescript
// Crear objetos
this.add.image(400, 300, "sky"); // Imagen
this.add.text(16, 16, "Score: 0"); // Texto
this.physics.add.sprite(100, 450, "dude"); // Sprite con físicas
```

## 🎮 Mecánicas del Juego

### Movimiento del Jugador

- **Horizontal**: Teclas de flecha ←→ o A/D
- **Salto**: Flecha ↑ o W (solo si está en el suelo)
- **Velocidad**: Se controla con `setVelocityX()` y `setVelocityY()`

### Sistema de Puntuación

- **+10 puntos** por cada estrella recogida
- El texto se actualiza inmediatamente
- Cuando se recogen todas las estrellas, aparecen de nuevo

### Progresión de Dificultad

- Cada vez que recoges todas las estrellas, aparece una nueva bomba
- Las bombas se mueven aleatoriamente y rebotan
- Tocar una bomba termina el juego

## 🔄 Ciclo de Vida del Juego

1. **Inicialización**: Se carga la configuración
2. **Preload**: Se cargan todos los assets
3. **Create**: Se inicializan los objetos del juego
4. **Update Loop**: Se ejecuta continuamente:
   - Verificar entrada del usuario
   - Actualizar posiciones
   - Verificar colisiones
   - Actualizar animaciones
   - Renderizar frame

## 📚 Conceptos Avanzados para Explorar

### Próximos Pasos de Aprendizaje:

1. **Múltiples Escenas**: Menú principal, game over, niveles
2. **Audio**: Efectos de sonido y música de fondo
3. **Partículas**: Efectos visuales (explosiones, chispas)
4. **Tweens**: Animaciones suaves de propiedades
5. **Tilemaps**: Niveles creados con tiles
6. **Save/Load**: Persistencia de datos
7. **Mobile Input**: Controles táctiles
8. **WebGL Shaders**: Efectos visuales avanzados

### Motores de Físicas Alternativos:

- **Matter.js**: Físicas más realistas y complejas
- **P2**: Físicas 2D con más opciones que Arcade

### Optimización:

- **Object Pooling**: Reutilizar objetos en lugar de crear/destruir
- **Texture Atlases**: Combinar múltiples imágenes en una sola
- **Audio Sprites**: Combinar múltiples sonidos

## 📖 Recursos Adicionales

- [Documentación Oficial de Phaser 3](https://docs.phaser.io/)
- [Ejemplos de Phaser 3](https://labs.phaser.io/)
- [Tutorial Oficial de Phaser 3](https://phaser.io/tutorials/making-your-first-phaser-3-game)
- [Phaser 3 API Reference](https://photonstorm.github.io/phaser3-docs/)

## 🎯 Ejercicios Propuestos

1. **Cambiar la velocidad del jugador** modificando los valores en `setVelocityX()`
2. **Añadir más plataformas** creando nuevos elementos en el grupo `platforms`
3. **Cambiar los colores** modificando `backgroundColor` y `setTint()`
4. **Modificar la gravedad** cambiando el valor en la configuración de físicas
5. **Añadir sonidos** cargando archivos de audio y reproduciéndolos en eventos
6. **Crear nuevos tipos de coleccionables** con diferentes puntuaciones
7. **Implementar vidas del jugador** en lugar de game over inmediato
8. **Añadir power-ups** que modifiquen temporalmente las habilidades del jugador

¡Experimenta con el código y aprende haciendo! 🚀

---

**¡Feliz desarrollo de juegos! 🎮✨**
