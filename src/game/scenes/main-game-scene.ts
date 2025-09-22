import { Scene } from "phaser";

/**
 * ESCENA PRINCIPAL DEL JUEGO
 * Esta clase extiende de Scene, que es la clase base para todas las escenas en Phaser.
 * Una escena representa una pantalla o estado del juego (menú, gameplay, game over, etc.)
 */
export class MainGameScene extends Scene {
  // GRUPOS Y OBJETOS DE JUEGO

  /** Grupo estático de plataformas - no se mueven y otros objetos pueden colisionar con ellas */
  platforms: Phaser.Physics.Arcade.StaticGroup;

  /** Sprite del jugador con físicas habilitadas */
  player: Phaser.Physics.Arcade.Sprite;

  // CONTROLES DE ENTRADA

  /** Teclas de cursor (flechas) del teclado */
  cursors: Phaser.Types.Input.Keyboard.CursorKeys;

  /** Teclas WASD para movimiento alternativo */
  keyW: Phaser.Input.Keyboard.Key; // Saltar
  keyA: Phaser.Input.Keyboard.Key; // Izquierda
  keyS: Phaser.Input.Keyboard.Key; // Abajo (no usado en este juego)
  keyD: Phaser.Input.Keyboard.Key; // Derecha

  // OBJETOS COLECCIONABLES Y ENEMIGOS

  /** Grupo dinámico de estrellas que el jugador puede recoger */
  stars: Phaser.Physics.Arcade.Group;

  /** Grupo dinámico de bombas (enemigos) */
  bombs: Phaser.Physics.Arcade.Group;

  // SISTEMA DE PUNTUACIÓN

  /** Puntuación actual del jugador */
  score = 0;

  /** Texto que muestra la puntuación en pantalla */
  scoreText: Phaser.GameObjects.Text;

  /**
   * CONSTRUCTOR DE LA ESCENA
   * Se ejecuta una sola vez cuando se crea la escena
   */
  constructor() {
    // Llamamos al constructor padre con el nombre de la escena
    super("Game");
  }

  /**
   * MÉTODO PRELOAD
   * Se ejecuta automáticamente antes de create().
   * Aquí cargamos todos los recursos (imágenes, sonidos, etc.) que usaremos en la escena.
   * Es importante cargar todos los assets antes de usarlos.
   */
  preload() {
    // Establecemos la ruta base donde están nuestros assets
    this.load.setPath("assets");

    // Cargamos imágenes simples (cada una con una clave única)
    this.load.image("sky", "sky.png"); // Fondo del cielo
    this.load.image("ground", "platform.png"); // Imagen para las plataformas
    this.load.image("star", "star.png"); // Imagen de las estrellas coleccionables
    this.load.image("bomb", "bomb.png"); // Imagen de las bombas (enemigos)

    // Cargamos un spritesheet (imagen que contiene múltiples frames para animación)
    this.load.spritesheet("dude", "dude.png", {
      frameWidth: 32, // Ancho de cada frame en píxeles
      frameHeight: 48, // Alto de cada frame en píxeles
    });
    // El spritesheet "dude.png" contiene 9 frames del personaje en diferentes poses
  }

  /**
   * MÉTODO CREATE
   * Se ejecuta automáticamente después de preload().
   * Aquí creamos y configuramos todos los objetos del juego.
   */
  create() {
    // CREAR FONDO
    // Añadimos la imagen de fondo centrada en la pantalla (400, 300 es el centro de 800x600)
    this.add.image(400, 300, "sky");

    // CREAR PLATAFORMAS
    // Creamos un grupo estático de plataformas (no se mueven, pero otros objetos colisionan con ellas)
    this.platforms = this.physics.add.staticGroup();

    // Plataforma del suelo (escalada x2 para que sea más ancha)
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();
    // refreshBody() actualiza el cuerpo de físicas después de cambiar la escala

    // Plataformas flotantes en diferentes posiciones
    this.platforms.create(600, 400, "ground"); // Plataforma derecha media
    this.platforms.create(50, 250, "ground"); // Plataforma izquierda alta
    this.platforms.create(750, 220, "ground"); // Plataforma derecha alta

    // CREAR JUGADOR
    // Creamos el sprite del jugador con físicas habilitadas
    this.player = this.physics.add.sprite(100, 450, "dude");

    // Configuramos las propiedades físicas del jugador
    this.player.setBounce(0.2); // El jugador rebota ligeramente al caer
    this.player.setCollideWorldBounds(true); // El jugador no puede salir de los límites del mundo

    // Establecemos colisión entre el jugador y las plataformas
    // Sin esto, el jugador atravesaría las plataformas
    this.physics.add.collider(this.player, this.platforms);

    // CREAR ANIMACIONES DEL JUGADOR
    // Las animaciones se crean usando los frames del spritesheet

    // Animación para caminar hacia la izquierda
    this.anims.create({
      key: "left", // Nombre de la animación
      frames: this.anims.generateFrameNumbers("dude", { start: 0, end: 3 }), // Frames 0-3
      frameRate: 10, // Velocidad de la animación (frames por segundo)
      repeat: -1, // -1 significa que se repite infinitamente
    });

    // Animación para estar quieto (pose neutral)
    this.anims.create({
      key: "turn",
      frames: [{ key: "dude", frame: 4 }], // Solo el frame 4 (pose estática)
      frameRate: 20,
      // No tiene repeat, así que se reproduce una vez
    });

    // Animación para caminar hacia la derecha
    this.anims.create({
      key: "right",
      frames: this.anims.generateFrameNumbers("dude", { start: 5, end: 8 }), // Frames 5-8
      frameRate: 10,
      repeat: -1,
    });

    // CONFIGURAR CONTROLES DE ENTRADA

    // Creamos las teclas de cursor (flechas) estándar
    this.cursors = this.input.keyboard!.createCursorKeys();

    // Registramos las teclas WASD como alternativa a las flechas
    // Esto permite que el jugador use cualquiera de los dos sistemas de control
    this.keyW = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W); // Saltar
    this.keyA = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A); // Izquierda
    this.keyS = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.S); // Abajo (no usado)
    this.keyD = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D); // Derecha

    // CREAR ESTRELLAS COLECCIONABLES

    // Creamos un grupo dinámico de estrellas
    this.stars = this.physics.add.group({
      key: "star", // Textura que usar para cada estrella
      repeat: 11, // Crear 12 estrellas en total (0-11 = 12)
      setXY: { x: 12, y: 0, stepX: 70 }, // Posición inicial y espaciado
      // Empiezan en x=12, y=0, cada una separada 70 píxeles en X
    });

    // Configuramos cada estrella individualmente
    this.stars.children.iterate((child) => {
      const star = child as Phaser.Physics.Arcade.Image;
      // Cada estrella rebota de forma aleatoria al caer
      star.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));
      return true; // Continúa iterando
    });

    // Las estrellas colisionan con las plataformas (no las atraviesan)
    this.physics.add.collider(this.stars, this.platforms);

    // Detectamos cuando el jugador toca una estrella
    // overlap() detecta superposición sin colisión física
    this.physics.add.overlap(
      this.player, // Objeto 1
      this.stars, // Objeto 2
      this.collectStar, // Función callback que se ejecuta
      undefined, // Condición adicional (ninguna)
      this // Contexto (this)
    );

    // CREAR INTERFAZ DE USUARIO (UI)

    // Texto que muestra la puntuación en la esquina superior izquierda
    this.scoreText = this.add.text(16, 16, "score: 0", {
      fontSize: "32px", // Tamaño de fuente
      color: "#000", // Color negro
    });

    // CREAR BOMBAS (ENEMIGOS)

    // Creamos un grupo vacío para las bombas (se añaden dinámicamente)
    this.bombs = this.physics.add.group();

    // Las bombas colisionan con las plataformas
    this.physics.add.collider(this.bombs, this.platforms);

    // Detectamos cuando el jugador toca una bomba (Game Over)
    // collider() detecta colisión física real
    this.physics.add.collider(
      this.player, // Objeto 1
      this.bombs, // Objeto 2
      this.hitBomb, // Función callback (termina el juego)
      undefined, // Condición adicional
      this // Contexto
    );
  }

  /**
   * MÉTODO UPDATE
   * Se ejecuta automáticamente en cada frame (normalmente 60 veces por segundo).
   * Aquí manejamos la lógica continua del juego: controles, movimiento, etc.
   */
  update() {
    // CONTROL HORIZONTAL (Izquierda/Derecha)

    if (this.cursors.left.isDown || this.keyA.isDown) {
      // Mover hacia la izquierda
      this.player.setVelocityX(-160); // Velocidad negativa = izquierda
      this.player.anims.play("left", true); // Reproducir animación de caminar izquierda
    } else if (this.cursors.right.isDown || this.keyD.isDown) {
      // Mover hacia la derecha
      this.player.setVelocityX(160); // Velocidad positiva = derecha
      this.player.anims.play("right", true); // Reproducir animación de caminar derecha
    } else {
      // No se presiona ninguna tecla horizontal
      this.player.setVelocityX(0); // Detener movimiento horizontal
      this.player.anims.play("turn"); // Mostrar pose estática
    }

    // CONTROL VERTICAL (Salto)

    // Solo permite saltar si se presiona la tecla Y el jugador está tocando el suelo
    if (
      (this.cursors.up.isDown || this.keyW.isDown) && // Tecla de salto presionada
      this.player.body && // El cuerpo físico existe
      (this.player.body as Phaser.Physics.Arcade.Body).touching.down // Está tocando algo por debajo
    ) {
      // Aplicar velocidad vertical negativa (hacia arriba)
      this.player.setVelocityY(-1000); // Velocidad negativa = hacia arriba
    }
  }

  /**
   * FUNCIÓN CALLBACK: RECOGER ESTRELLA
   * Se ejecuta automáticamente cuando el jugador toca una estrella.
   * Esta función maneja la lógica de puntuación y generación de nuevos niveles.
   *
   * @param _player - El jugador (no lo usamos, por eso tiene _)
   * @param star - La estrella que fue tocada
   */
  collectStar(_player: any, star: any) {
    // Convertimos el parámetro al tipo correcto
    const s = star as Phaser.Physics.Arcade.Image;

    // Deshabilitamos la estrella (la hace invisible e inactiva)
    s.disableBody(true, true); // (removeFromWorld, hideFromDisplay)

    // ACTUALIZAR PUNTUACIÓN
    this.score += 10; // Sumamos 10 puntos
    this.scoreText.setText("Score: " + this.score); // Actualizamos el texto

    // VERIFICAR SI SE RECOGIERON TODAS LAS ESTRELLAS
    if (this.stars.countActive(true) === 0) {
      // No quedan estrellas activas, generar nuevo nivel

      // Reactivar todas las estrellas en la parte superior
      this.stars.children.iterate((child) => {
        const star = child as Phaser.Physics.Arcade.Image;
        // Reactivamos cada estrella en su posición X original, pero arriba (Y=0)
        star.enableBody(true, star.x, 0, true, true);
        return true;
      });

      // GENERAR UNA NUEVA BOMBA
      // La bomba aparece en el lado opuesto al jugador para mayor desafío
      const x =
        this.player.x < 400
          ? Phaser.Math.Between(400, 800) // Si jugador está a la izquierda, bomba a la derecha
          : Phaser.Math.Between(0, 400); // Si jugador está a la derecha, bomba a la izquierda

      // Crear la bomba con propiedades físicas
      const bomb = this.bombs.create(x, 16, "bomb");
      bomb.setBounce(1); // Rebota completamente (sin perder energía)
      bomb.setCollideWorldBounds(true); // No sale de los límites del mundo
      bomb.setVelocity(Phaser.Math.Between(-200, 200), 20); // Velocidad aleatoria horizontal y ligera hacia abajo
      bomb.allowGravity = false; // Las bombas no son afectadas por la gravedad
    }
  }

  /**
   * FUNCIÓN CALLBACK: COLISIÓN CON BOMBA
   * Se ejecuta automáticamente cuando el jugador toca una bomba.
   * Esta función maneja el "Game Over" del juego.
   *
   * @param _player - El jugador (no lo usamos)
   * @param _bomb - La bomba que fue tocada (no la usamos)
   */
  hitBomb(_player: any, _bomb: any) {
    // PAUSAR TODA LA FÍSICA DEL JUEGO
    // Esto detiene el movimiento de todos los objetos físicos
    this.physics.pause();

    // EFECTO VISUAL DE MUERTE
    // Cambiamos el color del jugador a rojo para indicar que fue herido
    this.player.setTint(0xff0000); // 0xff0000 es rojo en hexadecimal

    // Cambiar a la animación estática
    this.player.anims.play("turn");

    // OPCIONES DE GAME OVER (comentadas para elegir)
    // this.scene.restart(); // Reiniciaría inmediatamente el juego
    // gameOver = true;      // Establecería una variable de estado

    // Pausar la escena (el juego se detiene pero no se reinicia)
    this.scene.pause();
  }
}
