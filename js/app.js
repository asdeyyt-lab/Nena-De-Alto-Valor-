/**
 * APP.JS - Aplicación principal
 * 
 * Integra:
 * - Navegación del sitio
 * - Motor narrativo (NarrativeEngine)
 * - Menú de historias dinámico con imágenes
 * - Renderización de nodos y opciones
 * - Sistema de guardado/carga
 * - 🎨 SISTEMA DE FONDOS DINÁMICOS: Actualiza automáticamente la imagen de fondo
 *   cuando el jugador interactúa con la historia
 * 
 * El elemento #bg (div con clase .background) se actualiza con:
 * - background-image: url('ruta/a/imagen.png')
 * - Transición suave de 0.4s para cambios visuales
 * - Mantiene legibilidad del diálogo sobre el fondo con backdrop-filter
 */

/* ===================== NAVEGACIÓN DEL SITIO ===================== */

function showSection(id) {
    document.querySelectorAll('main > section').forEach(section => {
        section.classList.remove('active');
    });
    
    const section = document.getElementById(id);
    if (section) {
        section.classList.add('active');
    }
}

function showPopup(key) {
    const content = popupContent[key];
    if (!content) return;

    const popup = document.getElementById('narrativePopup');
    document.getElementById('popupIcon').textContent = content.icon;
    document.getElementById('popupTitle').textContent = content.title;
    document.getElementById('popupText').textContent = content.text;
    popup.classList.add('active');
}

function closePopup() {
    document.getElementById('narrativePopup').classList.remove('active');
}

/* Cerrar popup al hacer clic fuera */
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('narrativePopup').addEventListener('click', function(e) {
        if (e.target === this) {
            closePopup();
        }
    });
});

/* ===================== SISTEMA DE SOUND EFFECTS ===================== */

const sounds = {};

function loadSounds() {
    const soundFiles = [
        'Campanas dia del matrimonio.mp3',
        'Canción fiesta michitron.mp3',
        'Canción intro.mp3',
        'Celebración por la firma de contrato de Kariña con la selección.mp3',
        'Jorgito descubre que está embarazo.mp3',
        'Jorgito llora porque Kariña no quizó al bebé.mp3',
        'Kariña corre por el aeropuerto.mp3',
        'Kariña se enoja por el embarazo.mp3',
        'Richard miaus entrando al juego.mp3',
        'Sonido para presentar a Kariña y a Jorgito.mp3'
    ];

    soundFiles.forEach(file => {
        const name = file.replace('.mp3', '').toLowerCase().replace(/ /g, '_').replace(/[^a-z0-9_]/g, '');
        sounds[name] = new Audio(`assets/Sound Effects/${file}`);
    });
}

function playSound(name) {
    if (sounds[name]) {
        sounds[name].currentTime = 0; // Reset to start for repeated plays
        sounds[name].play();
    }
}

/* ===================== INICIALIZACIÓN DEL JUEGO ===================== */

window.gameReady = false;

function initializeGame() {
    // Validar que el engine y historias estén disponibles
    if (typeof NarrativeEngine === 'undefined' || typeof STORIES === 'undefined') {
        console.log('Esperando NarrativeEngine y STORIES...');
        setTimeout(initializeGame, 100);
        return;
    }

    console.log('Inicializando juego...');

    // Cargar efectos de sonido
    loadSounds();

    // ===== INSTANCIA DEL ENGINE =====
    const engine = new NarrativeEngine();
    engine.loadStories(window.STORIES);

    // ===== ELEMENTOS DEL DOM =====
    const $app = document.getElementById('app');
    const $screenStart = document.getElementById('screen-start');
    const $screenGame = document.getElementById('screen-game');
    const $screenEnd = document.getElementById('screen-end');
    
    const $btnStart = document.getElementById('btn-start');
    const $btnContinue = document.getElementById('btn-continue');
    const $btnSave = document.getElementById('btn-save');
    const $btnLoad = document.getElementById('btn-load');
    const $btnRestart = document.getElementById('btn-restart');
    const $btnBackStart = document.getElementById('btn-back-start');
    
    const $dialogue = document.getElementById('dialogue');
    const $nameplate = document.getElementById('nameplate');
    const $choices = document.getElementById('choices');
    const $bg = document.getElementById('bg');

    // ===== FUNCIONES AUXILIARES =====
    
    /**
     * Cambiar pantalla activa
     */
    function showScreen(screenName) {
        document.querySelectorAll('#app .screen').forEach(s => {
            s.classList.remove('active');
        });
        
        // 🐛 CORRECCIÓN DE BUG: Resetear estados del cuadro de diálogo al cambiar pantalla
        // Esto evita que el cuadro quede mal posicionado al volver al menú
        if ($dialogue?.parentElement) {
            $dialogue.parentElement.classList.remove('show', 'hide');
        }
        if ($choices) {
            $choices.innerHTML = '';
        }
        // Solo resetear fondo si NO es la pantalla final (para mantener imagen visible en pantalla final)
        if ($bg && screenName !== 'end') {
            $bg.style.backgroundImage = 'none';
            $bg.style.opacity = '1';
        }
        
        const target = document.getElementById(`screen-${screenName}`);
        if (target) {
            target.classList.add('active');
        }
    }

    /**
     * Renderizar menú principal de historias con imágenes representativas
     * @param {Object} menuData - {title, stories: [{id, title, descripcion, imagen}, ...]}
     */
    function renderMenu(menuData) {
        // En el start screen el contenedor principal que aloja el menú de historias
        const menuContainer = $screenStart.querySelector('.start-card') || document.querySelector('.hero-left') || $screenStart.querySelector('.hero-inner');
        if (!menuContainer) return;

        // Reordenar las historias según el orden deseado
        menuData.stories.sort((a, b) => {
            const desiredOrder = ['embarazo', 'estadio', 'miautron', 'boda'];
            return desiredOrder.indexOf(a.id) - desiredOrder.indexOf(b.id);
        });

        // Vaciar y crear nuevo contenido
        const startButtons = menuContainer.querySelector('.start-buttons');
        if (startButtons) {
            startButtons.innerHTML = '';

            // Crear contenedor para botones de historias
            const storiesContainer = document.createElement('div');
            storiesContainer.className = 'stories-menu-grid';
            storiesContainer.style.cssText = `
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                gap: 20px;
                margin-bottom: 24px;
                width: 100%;
            `;

            menuData.stories.forEach(story => {
                // Crear tarjeta de historia
                const storyCard = document.createElement('div');
                storyCard.className = 'story-card';
                storyCard.style.cssText = `
                    border-radius: 18px;
                    overflow: hidden;
                    cursor: pointer;
                    transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
                    box-shadow: 0 8px 24px rgba(255, 107, 157, 0.15);
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.85));
                    border: 2px solid rgba(255, 107, 157, 0.1);
                    backdrop-filter: blur(10px);
                `;
                
                // HTML interno de la tarjeta
                let cardHTML = '';
                
                // Si hay imagen, mostrarla
                if (story.imagen) {
                    cardHTML += `
                        <div style="width: 100%; height: 200px; overflow: hidden; background: linear-gradient(135deg, #E8CFC4, #FFF4A3);">
                            <img 
                                src="${story.imagen}" 
                                alt="${story.title}"
                                style="width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s ease;"
                                onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 240 200%22%3E%3Crect fill=%22%23E8CFC4%22 width=%22240%22 height=%22200%22/%3E%3C/svg%3E'"
                            />
                        </div>
                    `;
                } else {
                    cardHTML += `
                        <div style="width: 100%; height: 200px; background: linear-gradient(135deg, #FF6B9D, #FFB6D9); display: flex; align-items: center; justify-content: center; font-size: 3rem;">
                            📖
                        </div>
                    `;
                }
                
                // Contenido de la tarjeta
                cardHTML += `
                    <div style="padding: 18px; text-align: left;">
                        <h3 style="margin: 0 0 8px 0; font-size: 1.15em; font-weight: 700; color: #2a2a2a; font-family: 'Nunito', sans-serif;">${story.title}</h3>
                        <p style="margin: 0; font-size: 0.85em; color: #555; line-height: 1.5; font-family: 'Inter', sans-serif;">${story.descripcion}</p>
                    </div>
                `;
                
                storyCard.innerHTML = cardHTML;
                
                // Event listener para iniciar la historia
                storyCard.addEventListener('click', () => {
                    console.log(`Iniciando historia: ${story.id}`);
                    engine.startStory(story.id);
                });
                
                // Hover effect mejorado
                storyCard.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-8px) scale(1.02)';
                    this.style.boxShadow = '0 16px 40px rgba(255, 107, 157, 0.3)';
                    this.querySelector('img')?.style.setProperty('transform', 'scale(1.08)', 'important');
                });
                
                storyCard.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                    this.style.boxShadow = '0 8px 24px rgba(255, 107, 157, 0.15)';
                    this.querySelector('img')?.style.setProperty('transform', 'scale(1)', 'important');
                });
                
                storiesContainer.appendChild(storyCard);
            });

            startButtons.appendChild(storiesContainer);

            // Agregar botón para continuar si hay partida guardada
            const btnContinueMenu = document.createElement('button');
            btnContinueMenu.className = 'btn link';
            btnContinueMenu.textContent = '↻ Continuar partida anterior';
            btnContinueMenu.style.cssText = `
                display: block;
                margin-top: 16px;
                font-size: 14px;
                opacity: 0.75;
            `;
            btnContinueMenu.addEventListener('click', () => {
                const ok = engine.load();
                if (!ok) {
                    alert('No hay partida guardada.');
                } else {
                    showScreen('game');
                }
            });
            startButtons.appendChild(btnContinueMenu);
        }
    }

    /**
     * Renderizar nodo actual con texto, opciones y FONDO DINÁMICO
     * @param {Object} renderData - {storyId, nodeId, texto, opciones, isFinal, summary, fondo, character}
     */
    function renderNode(renderData) {
        const { texto, opciones, isFinal, summary, fondo, character } = renderData;

        // Mostrar pantalla de juego
        showScreen('game');

        // 🎨 SISTEMA DE FONDOS DINÁMICOS
        // Actualizar la imagen de fondo si el nodo tiene la propiedad 'fondo'
        if (fondo && $bg) {
            // Usar transición para cambio suave de fondo
            $bg.style.backgroundImage = `url('${fondo}')`;
            $bg.style.opacity = '0.95'; // Mantener visibilidad del diálogo
        } else if ($bg) {
            // Si no hay fondo específico, mantener el anterior o usar transparente
            $bg.style.backgroundImage = 'none';
            $bg.style.opacity = '1';
        }

        // Actualizar texto del nodo
        if ($dialogue) {
            $dialogue.textContent = texto;
            $dialogue.parentElement?.classList.remove('hide');
            $dialogue.parentElement?.classList.add('show');
        }

        // Aplicar color de personaje y nombre
        if ($nameplate && $dialogue?.parentElement) {
            const dialoguePanel = $dialogue.parentElement;
            
            // Mapeo de nombres de personajes
            const characterNames = {
                'karina': 'Karina',
                'jorgito': 'Jorgito',
                'richard': 'Richard',
                'kika': 'Kika Miaus',
                'narrador': 'Narrador'
            };
            
            const characterName = characterNames[character] || 'Narrador';
            $nameplate.textContent = characterName;
            
            // Aplicar atributo data-character para coloring
            if (character) {
                dialoguePanel.setAttribute('data-character', character);
            }
        }

        // Si es un final, mostrar pantalla de fin
        if (isFinal) {
            setTimeout(() => {
                const $endTitle = document.getElementById('end-title');
                const $endSummary = document.getElementById('end-summary');
                
                if ($endTitle) {
                    $endTitle.textContent = summary || '✨ FIN ✨';
                }
                if ($endSummary) {
                    $endSummary.innerHTML = `<p>${texto}</p><div style="margin-top: 1rem; font-size: 1.2em;">${summary || ''}</div>`;
                }
                
                showScreen('end');
            }, 800);
            return;
        }

        // Generar botones de opciones dinámicamente
        if ($choices) {
            $choices.innerHTML = '';

            opciones.forEach((opcion, index) => {
                const btn = document.createElement('button');
                btn.className = 'choice-btn';
                btn.textContent = opcion.texto;

                btn.addEventListener('click', () => {
                    // Efectos visuales
                    Array.from($choices.children).forEach(c => {
                        c.classList.add('dim');
                    });
                    btn.classList.remove('dim');
                    btn.classList.add('selected', 'pulse-glow');

                    if ($dialogue?.parentElement) {
                        $dialogue.parentElement.classList.remove('show');
                        $dialogue.parentElement.classList.add('hide');
                    }

                    // Esperar animación y cambiar nodo
                    setTimeout(() => {
                        engine.selectOption(index);
                    }, 260);
                });

                $choices.appendChild(btn);
            });
        }
    }

    // ===== CALLBACKS DEL ENGINE =====

    /**
     * Callback cuando el menú se debe renderizar
     */
    engine.onMenuRender = (menuData) => {
        showScreen('start');
        renderMenu(menuData);
    };

    /**
     * Callback cuando un nodo se debe renderizar
     */
    engine.onRender = (renderData) => {
        renderNode(renderData);
    };

    // ===== EVENT LISTENERS =====

    if ($btnStart) {
        $btnStart.addEventListener('click', () => {
            engine.showMenu();
        });
    }

    if ($btnSave) {
        $btnSave.addEventListener('click', () => {
            engine.save();
            alert('Partida guardada correctamente.');
        });
    }

    if ($btnLoad) {
        $btnLoad.addEventListener('click', () => {
            const ok = engine.load();
            if (!ok) {
                alert('No hay partida guardada.');
            }
        });
    }

    if ($btnRestart) {
        $btnRestart.addEventListener('click', () => {
            engine.showMenu();
        });
    }

    if ($btnBackStart) {
        $btnBackStart.addEventListener('click', () => {
            engine.showMenu();
        });
    }

    // ===== INICIO =====
    showScreen('start');
    
    // Mostrar menú de historias
    engine.showMenu();

    const left = document.querySelector('.hero-left');
    if (left) left.classList.add('show');

    window.gameReady = true;
    console.log('✅ Juego listo!');
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initializeGame, 500);
    });
} else {
    setTimeout(initializeGame, 500);
}
