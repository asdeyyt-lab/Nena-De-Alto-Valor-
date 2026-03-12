/**
 * GAME-ENGINE.JS - Motor Narrativo Modular
 * 
 * Características:
 * - Carga dinámica de historias desde JSON
 * - Menú principal con múltiples historias
 * - Detección automática de finales
 * - Generación dinámica de opciones
 * - Sistema de estado y progreso
 * - 🎨 SISTEMA DE FONDOS DINÁMICOS: Cada nodo puede incluir una propiedad "fondo"
 *   que contiene la ruta a una imagen (ej: "assets/boda/21.png")
 *   La imagen se actualiza automáticamente al cambiar de nodo
 * 
 * Uso de fondos:
 * - Agregar propiedad "fondo" a cualquier nodo: { texto: "...", fondo: "assets/categoria/imagen.png" }
 * - Si no hay fondo, el nodo usa el fondo anterior o ninguno
 * - Las rutas deben ser relativas a la raíz del proyecto
 */

class NarrativeEngine {
  constructor() {
    this.stories = {};              // {storyId: storyData}
    this.currentStory = null;        // ID de historia activa
    this.currentNode = null;         // Nodo actual dentro de la historia
    this.state = {};                 // Estado del jugador (vars, progreso, etc)
    this.onRender = null;            // Callback para renderizar cambios
    this.onMenuRender = null;        // Callback para renderizar menú
  }

  /**
   * Cargar historias desde JSON
   * @param {Object} storiesData - {storyId: storyJSON, ...}
   */
  loadStories(storiesData) {
    this.stories = storiesData;
  }

  /**
   * Mostrar menú principal con opciones disponibles
   */
  showMenu() {
    this.currentStory = null;
    this.currentNode = null;
    
    const menuData = {
      title: '🎭 Elige tu Historia',
      stories: Object.entries(this.stories).map(([id, data]) => ({
        id,
        title: data.titulo || id,
        descripcion: data.descripcion || 'Sin descripción',
        imagen: data.imagen || null // Incluir ruta de imagen si existe
      }))
    };
    
    if (this.onMenuRender) {
      this.onMenuRender(menuData);
    }
  }

  /**
   * Iniciar una historia específica
   * @param {string} storyId - ID de la historia a cargar
   */
  startStory(storyId) {
    if (!this.stories[storyId]) {
      console.error(`Historia no encontrada: ${storyId}`);
      return;
    }
    
    this.currentStory = storyId;
    this.currentNode = 'inicio'; // Asumir que todas las historias comienzan en "inicio"
    
    // Inicializar estado si es necesario
    if (!this.state[storyId]) {
      this.state[storyId] = {
        choices: [],
        progress: 0,
        vars: {}
      };
    }
    
    this._render();
  }

  /**
   * Renderizar nodo actual
   * Incluye: texto, opciones, final, resumen, FONDO dinámico y CHARACTER
   */
  _render() {
    if (!this.currentStory || !this.currentNode) return;
    
    const story = this.stories[this.currentStory];
    const node = story[this.currentNode];
    
    if (!node) {
      console.error(`Nodo no encontrado: ${this.currentNode} en ${this.currentStory}`);
      return;
    }
    
    // Detectar si es un final automáticamente
    const isFinal = !!node.final;
    
    // SISTEMA DE FONDOS Y CHARACTER: Incluir propiedades de nodo si existen
    const renderData = {
      storyId: this.currentStory,
      nodeId: this.currentNode,
      texto: node.texto,
      opciones: node.opciones || [],
      isFinal: isFinal,
      summary: node.summary || null,
      fondo: node.fondo || null,  // 🎨 Propiedad para imagen de fondo dinámico
      character: node.character || 'narrador'  // 🎨 Propiedad para colorear personajes
    };
    
    if (this.onRender) {
      this.onRender(renderData);
    }
  }

  /**
   * Manejar selección de opción
   * @param {number} optionIndex - Índice de la opción seleccionada
   */
  selectOption(optionIndex) {
    if (!this.currentStory || !this.currentNode) return;
    
    const story = this.stories[this.currentStory];
    const node = story[this.currentNode];
    
    if (!node || !node.opciones || !node.opciones[optionIndex]) {
      console.error(`Opción inválida: ${optionIndex}`);
      return;
    }
    
    const option = node.opciones[optionIndex];
    
    // Guardar elección en historial
    if (this.state[this.currentStory]) {
      this.state[this.currentStory].choices.push({
        node: this.currentNode,
        choice: option.texto,
        destination: option.destino
      });
    }
    
    // Navegar al siguiente nodo
    this.currentNode = option.destino;
    this._render();
  }

  /**
   * Volver al menú principal
   */
  backToMenu() {
    this.showMenu();
  }

  /**
   * Guardar progreso en localStorage
   */
  save() {
    const data = {
      currentStory: this.currentStory,
      currentNode: this.currentNode,
      state: this.state
    };
    localStorage.setItem('narrative_save', JSON.stringify(data));
  }

  /**
   * Cargar progreso desde localStorage
   */
  load() {
    const raw = localStorage.getItem('narrative_save');
    if (!raw) return false;
    
    try {
      const data = JSON.parse(raw);
      this.currentStory = data.currentStory;
      this.currentNode = data.currentNode;
      this.state = data.state;
      this._render();
      return true;
    } catch (e) {
      console.error('Error cargando partida:', e);
      return false
    }
  }
}

// Hacer disponible globalmente
window.NarrativeEngine = NarrativeEngine;

/**
 * HISTORIAS - Definición de todas las narrativas
 * 
 * Estructura de cada historia:
 * {
 *   titulo: "Nombre de la historia",
 *   descripcion: "Breve descripción",
 *   [nodoId]: {
 *     texto: "Contenido del nodo",
 *     opciones: [
 *       { texto: "Opción 1", destino: "nodoSiguiente" },
 *       ...
 *     ],
 *     final: true (opcional - marca que es un nodo final)
 *   }
 * }
 */

window.STORIES = {
  /**
   * ============================================
   * HISTORIA 1: LA BODA PERFECTA (9 imágenes)
   * ============================================
   * Cada nodo corresponde a una imagen específica
   */
  boda: {
    titulo: '💒 La Boda Perfecta',
    descripcion: ':Todo está listo para el gran día. El vestido, los invitados y el altar te esperan mientras caminas hacia una de las decisiones más importantes de tu vida.
',
    imagen: 'assets/boda/1.Kariña%20se%20alista%20para%20el%20matrimonio.png',
    
    // IMAGEN 1: Kariña se alista para el matrimonio
    inicio: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/1.Kariña%20se%20alista%20para%20el%20matrimonio.png',
      opciones: [
        { texto: 'Continuar', destino: 'altar' }
      ]
    },

    // IMAGEN 2: Kariña se encuentra en el altar con Jorgito
    altar: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/2.Kariña%20se%20encuentra%20en%20el%20altar%20con%20Jorgito.png',
      opciones: [
        { texto: 'Seguir adelante', destino: 'matrimonio' },
        { texto: 'Buscar a Richard', destino: 'busca_richard' }
      ]
    },

    // IMAGEN 3: Kariña se casa con Jorgito
    matrimonio: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/3.Kariña%20se%20casa%20con%20Jorgito.png',
      opciones: [
        { texto: 'Continuar con la vida', destino: 'familia' }
      ]
    },

    // IMAGEN 4: Kariña forma una familia con Jorgito
    familia: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/4.Kariña%20forma%20una%20familia%20con%20Jorgito.png',
      opciones: [
        { texto: 'Años pasan...', destino: 'separacion' },
        { texto: 'Final: Vida Feliz', destino: 'final_feliz_familia' }
      ]
    },

    // IMAGEN 4b: Kariña se va de la boda para buscar a Richard
    busca_richard: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/4.Kariña%20se%20va%20de%20la%20boda%20para%20buscar%20a%20Richard.png',
      opciones: [
        { texto: 'Encontrar a Richard', destino: 'encuentra_richard' }
      ]
    },

    // IMAGEN 5: Kariña se encuentra con Richard
    encuentra_richard: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/5.Kariña%20se%20encuentra%20con%20Richard.png',
      opciones: [
        { texto: 'Huir con él', destino: 'se_queda_richard' },
        { texto: 'Volver a Jorgito', destino: 'altar' }
      ]
    },

    // IMAGEN 6: Kariña se queda con Richard
    se_queda_richard: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/6.Kariña%20se%20queda%20con%20Richard.png',
      opciones: [
        { texto: 'Elegir su propio camino', destino: 'se_elige_misma' }
      ]
    },

    // IMAGEN 7: Kariña se elige a si misma
    se_elige_misma: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/7.Kariña%20se%20elige%20a%20si%20misma.png',
      opciones: [
        { texto: 'Ver qué pasa con el tiempo', destino: 'separacion' }
      ]
    },

    // IMAGEN 8: Kariña se separa de Jorgito pero está presente con su hija
    separacion: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/8.Kariña%20se%20separa%20de%20Jorgito%20pero%20está%20presenta%20con%20su%20hija.png',
      final: true,
      summary: '📖 Final: La Vida Continuó - Un capítulo cerrado, otro comenzó'
    },

    final_feliz_familia: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/boda/4.Kariña%20forma%20una%20familia%20con%20Jorgito.png',
      final: true,
      summary: '🏡 Final: Feliz para Siempre - Encontraste tu paz'
    }
  },

  /**
   * ============================================
   * HISTORIA 2: ENCUENTRO EN EL ESTADIO (7 imágenes)
   * ============================================
   */
  estadio: {
    titulo: '⚽ Encuentro en el Estadio',
    descripcion: 'Un evento profesional donde todo puede cambiar',
    imagen: 'assets/estadio/1.%20estadio.png',
    
    // IMAGEN 1: estadio
    inicio: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/estadio/1.%20estadio.png',
      opciones: [
        { texto: 'Ir al vestuario', destino: 'vestuario' }
      ]
    },

    // IMAGEN 2: karina en el vestuario
    vestuario: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/estadio/2.%20karina%20en%20el%20vestuario.png',
      opciones: [
        { texto: 'Esperar a Richard', destino: 'karina_richard_vestuario' }
      ]
    },

    // IMAGEN 3: karina y richard vestuario
    karina_richard_vestuario: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/estadio/3.karina%20y%20richard%20vestuario.png',
      opciones: [
        { texto: 'Ver a Richard ir al partido', destino: 'richard_partido' },
        { texto: 'Quedarse un poco más', destino: 'maquilla' }
      ]
    },

    // IMAGEN 4: richard sale al partido
    richard_partido: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/estadio/4.%20richard%20sale%20al%20partido.png',
      opciones: [
        { texto: 'Ir a prepararse', destino: 'maquilla' }
      ]
    },

    // IMAGEN 5a: Kariña se maquilla para la cita
    maquilla: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/estadio/5.Kariña%20se%20maquilla%20para%20la%20cita.png',
      opciones: [
        { texto: 'Encontrarse con Richard', destino: 'karina_richard_cita' },
        { texto: 'Volver al trabajo', destino: 'trabajo' }
      ]
    },

    // IMAGEN 5b: Richard y Kariña en la cita
    karina_richard_cita: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/estadio/5.Richard%20y%20Kariña%20en%20la%20cita.png',
      opciones: [
        { texto: 'Ir a sua casa', destino: 'casa_richard' },
        { texto: 'Terminar la noche aquí', destino: 'trabajo' }
      ]
    },

    // IMAGEN 6: Richard y Kariña en la casa
    casa_richard: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/estadio/6.Richard%20y%20Kariña%20en%20la%20casa.png',
      final: true,
      summary: '❤️ Final: Un Nuevo Comienzo - La pasión cambió todo'
    },

    trabajo: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/estadio/1.%20estadio.png',
      final: true,
      summary: '🎯 Final: El Trabajo Es Lo Primero - Tu carrera brilla'
    }
  },

  /**
   * ============================================
   * HISTORIA 3: EL EMBARAZO INESPERADO (5 imágenes)
   * ============================================
   */
  embarazo: {
    titulo: '🤰 El Embarazo Inesperado',
    descripcion: 'Una noticia que lo cambia todo',
    imagen: 'assets/embarazo/1Jorgito%20se%20entera%20que%20está%20embarazado.png',
    
    // IMAGEN 1: Jorgito se entera que está embarazado
    inicio: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/embarazo/1Jorgito%20se%20entera%20que%20está%20embarazado.png',
      opciones: [
        { texto: 'Hablar con Jorgito', destino: 'jorgito_recibe' }
      ]
    },

    // IMAGEN 2: Jorgito recibe a Kariña
    jorgito_recibe: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/embarazo/2.Jorgito%20recibe%20a%20Kariña.png',
      opciones: [
        { texto: 'Contar la noticia', destino: 'jorgito_dice' }
      ]
    },

    // IMAGEN 3: Jorgito le dice que está embarazado
    jorgito_dice: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/embarazo/3.Jorgito%20le%20dice%20que%20está%20embarazado.png',
      opciones: [
        { texto: 'Reaccionar con enojo', destino: 'se_enoja' },
        { texto: 'Celebrar la noticia', destino: 'celebra' }
      ]
    },

    // IMAGEN 4: Kariña se enoja
    se_enoja: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/embarazo/4.Kariña%20se%20enoja.png',
      final: true,
      summary: '😠 Final: Conflicto y Dolor - No todo sale como se esperaba'
    },

    // IMAGEN 5: Kariña celebra el embarazo
    celebra: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/embarazo/5.Kariña%20celebra%20el%20embarazo.png',
      final: true,
      summary: '🎉 Final: Alegría Infinita - La vida te sorprendió con lo mejor'
    }
  },

  /**
   * ============================================
   * HISTORIA 4: LA FIESTA DE MIAUTRON (3 imágenes)
   * ============================================
   * Nota: Solo 3 imágenes - puedes expandir la historia
   * agregando más escenas entre ellas o después
   */
  miautron: {
    titulo: '🎉 La Fiesta de Miautron',
    descripcion: 'Una noche de celebración y decisiones',
    imagen: 'assets/michitron/1.%20Kariña%20sale%20para%20celebrar%20el%20contrato.png',
    
    // IMAGEN 1: Kariña sale para celebrar el contrato
    inicio: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/michitron/1.%20Kariña%20sale%20para%20celebrar%20el%20contrato.png',
      opciones: [
        { texto: 'Conocer gente nueva', destino: 'se_acerca_gata' },
        { texto: 'Bailar con amigas', destino: 'bailar_amigas' }
      ]
    },

    // IMAGEN 2: Kariña se acerca a la gata bonita
    se_acerca_gata: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/michitron/2.%20Kariña%20se%20acerca%20a%20la%20gata%20bonita.png',
      opciones: [
        { texto: 'Ir a un lugar más tranquilo', destino: 'sola_con_gata' },
        { texto: 'Volver con las amigas', destino: 'bailar_amigas' }
      ]
    },

    // IMAGEN 3: Kariña se queda sola con la gata
    sola_con_gata: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. [COMPLETA ESTE TEXTO]',
      fondo: 'assets/michitron/3.%20Kariña%20se%20queda%20sola%20con%20la%20gata.png',
      final: true,
      summary: '✨ Final: Momento Especial - Algo mágico sucedió esta noche'
    },

    // ESCENA ADICIONAL (creada para completar la historia)
    bailar_amigas: {
      texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. [COMPLETA ESTE TEXTO - Kariña disfruta con sus amigas]',
      fondo: 'assets/michitron/1.%20Kariña%20sale%20para%20celebrar%20el%20contrato.png',
      final: true,
      summary: '💃 Final: Noche Inolvidable - La amistad es lo más valioso'
    }
  }
};
