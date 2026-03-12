

/* ==================== NOVEL.JS - Sistema de Visual Novel Interactiva ====================
   Nena de Alto Valor - Narrativa Completa
   ==================== */

class VisualNovel {
  constructor() {
    this.currentScene = 0;
    this.isTyping = false;
    this.typingSpeed = 35;
    this.currentBackground = '';
    this.typingTimer = null;
    this.typingResolve = null;
    this.scenes = this.initializeStory();
    this.history = [];
    this.progress = this.loadProgress();
    document.addEventListener('keydown', (e) => {
      if (this.isTyping && (e.key === ' ' || e.key === 'Enter')) {
        this.handleScreenClick();
      }
    });
  }

  initializeStory() {
    return [
      { id: "menu", type: "menu" },
      { id: "personajes", type: "characters" },
      { id: "creditos", type: "credits" },
      { id: "embarazo_0", character: "narrador", text: "Karina llega emocionada a la casa. Tiene una gran noticia sobre su trabajo con Miau Colombia.", background: "./assets/embarazo/1Jorgito se entera que está embarazado.png" },
      { id: "embarazo_1", character: "karina", text: "Jorgito, tengo algo importante que contarte.", background: "./assets/embarazo/2.Jorgito recibe a Kariña.png" },
      { id: "embarazo_2", character: "karina", text: "Fiché con Miau Colombia. Voy a diseñar las camisetas del equipo.", background: "./assets/embarazo/2.Jorgito recibe a Kariña.png" },
      { id: "embarazo_3", character: "jorgito", text: "Ah… sí, sí… Qué bien.", background: "./assets/embarazo/3.Jorgito le dice que está embarazado.png" },
      { id: "embarazo_4", character: "karina", text: "Jorgito, es un gran paso para mí.", background: "./assets/embarazo/3.Jorgito le dice que está embarazado.png" },
      { id: "embarazo_5", character: "jorgito", text: "Sí, pero… eso no es lo importante ahora.", background: "./assets/embarazo/3.Jorgito le dice que está embarazado.png" },
      { id: "embarazo_6", character: "karina", text: "¿Cómo que no?", background: "./assets/embarazo/3.Jorgito le dice que está embarazado.png" },
      { id: "embarazo_7", character: "jorgito", text: "Karina… tengo una noticia mucho más grande.", background: "./assets/embarazo/3.Jorgito le dice que está embarazado.png" },
      { id: "embarazo_8", character: "karina", text: "¿…?", background: "./assets/embarazo/3.Jorgito le dice que está embarazado.png" },
      { id: "embarazo_9", character: "jorgito", text: "Estoy embarazado.", background: "./assets/embarazo/3.Jorgito le dice que está embarazado.png" },
      { id: "embarazo_10", character: "karina", text: "¿QUÉ?", background: "./assets/embarazo/4.Kariña se enoja.png" },
      { id: "embarazo_11", character: "jorgito", text: "Sí…", background: "./assets/embarazo/3.Jorgito le dice que está embarazado.png" },
      { id: "embarazo_decision", character: "narrador", text: "¿QUÉ HARÁ KARINA?", background: "./assets/embarazo/4.Kariña se enoja.png", type: "decision", options: [{ text: "Celebrar la noticia y organizar un baby shower para Jorgito.", next: "embarazo_final_celebrar" }, { text: "Ignorar lo que dijo Jorgito y dejar la conversación para irte.", next: "embarazo_final_ignorar" }] },
      { id: "embarazo_final_celebrar", character: "narrador", text: "Celebras con alegría la noticia de que Jorgito está embarazado. ¡Organizas un baby shower especial!", background: "./assets/embarazo/5.Kariña celebra el embarazo.png", type: "ending", title: "Final: Celebración 🎉👶" },
      { id: "embarazo_final_ignorar", character: "narrador", text: "Ignoras lo que Jorgito acaba de decir y dejas la conversación para irte. Las cosas quedan sin resolver entre ustedes.", background: "./assets/embarazo/4.Kariña se enoja.png", type: "ending", title: "Final: Conflicto 😔" },
      { id: "estadio_0", character: "narrador", text: "Llegas para revisar que tus diseños estén bien y que las camisetas le queden a la perfección a los jugadores.", background: "./assets/estadio/1. estadio.png" },
      { id: "estadio_1", character: "narrador", text: "El último jugador es Richard Miaus.", background: "./assets/estadio/2. karina en el vestuario.png", type: "decision", options: [{ text: "Hablarle formalmente", next: "estadio_formal_0" }, { text: "Coquetear", next: "estadio_coquetea_0" }] },
      { id: "estadio_formal_0", character: "richard", text: "Me gusta mucho tu trabajo, te felicito.", background: "./assets/estadio/3.karina y richard vestuario.png" },
      { id: "estadio_formal_1", character: "karina", text: "Me alegra mucho que te haya gustado, Richard. Ojalá te vaya bien en el partido.", background: "./assets/estadio/3.karina y richard vestuario.png" },
      { id: "estadio_formal_2", character: "richard", text: "Gracias Kariña, que estés bien.", background: "./assets/estadio/4. richard sale al partido.png", type: "ending", title: "Final: Éxito profesional 💼✨" },
      { id: "estadio_coquetea_0", character: "karina", text: "¿Te quedó bien la camiseta, Richard? Se te ve muy bien.", background: "./assets/estadio/3.karina y richard vestuario.png" },
      { id: "estadio_coquetea_1", character: "richard", text: "Muchas gracias, Kariña, al final es gracias a ti, eres muy talentosa.", background: "./assets/estadio/3.karina y richard vestuario.png" },
      { id: "estadio_coquetea_2", character: "karina", text: "jajaja eres muy ocurrente Richard.", background: "./assets/estadio/3.karina y richard vestuario.png" },
      { id: "estadio_coquetea_3", character: "richard", text: "Te gustaría ir a un Starbucks de salmón conmigo?", background: "./assets/estadio/3.karina y richard vestuario.png" },
      { id: "estadio_coquetea_4", character: "karina", text: "Si, me encantaría Richard.", background: "./assets/estadio/5.Kariña se maquilla para la cita.png" },
      { id: "estadio_coquetea_5", character: "richard", text: "Mi representante se comunicará contigo para confirmarte la fecha, ya me voy al partido.", background: "./assets/estadio/4. richard sale al partido.png", type: "ending", title: "Final: Cita en Starbucks 💕☕" },
      { id: "michitron_0", character: "narrador", text: "Sales a festejar con tus amigos a celebrar el contrato que hiciste con la selección.", background: "./assets/michitron/1.Haciendo la fila para miautron.png" },
      { id: "michitron_1", character: "narrador", text: "Dentro de la discoteca ves a una gata blanca muy hermosa que llama tu atención.", background: "./assets/michitron/2. Kariña sale para celebrar el contrato.png", type: "decision", options: [{ text: "Quedarte con tus amigos", next: "michitron_amigos_0" }, { text: "Hablar con la gata", next: "michitron_gata_0" }] },
      { id: "michitron_amigos_0", character: "narrador", text: "Se quedan hasta la madrugada con tus amigos.", background: "./assets/michitron/3.final amigos.png", type: "ending", title: "Final: Noche con amigas 👯💕" },
      { id: "michitron_gata_0", character: "karina", text: "Hola, ¿cómo estás? Te ves muy hermosa.", background: "./assets/michitron/3. Kariña se acerca a la gata bonita.png" },
      { id: "michitron_gata_1", character: "kika", text: "Gracias, preciosa. Me llamo Kika Miaus. Atentamente, la disciplina amor.", background: "./assets/michitron/. Kariña se queda sola con la gata.png", type: "decision", options: [{ text: "Seguir coqueteando", next: "michitron_coquetea_0" }, { text: "Regresar a casa", next: "michitron_regresa_0" }] },
      { id: "michitron_regresa_0", character: "karina", text: "Bueno, que estés bien, pero me tengo que ir.", background: "./assets/michitron/. Kariña se queda sola con la gata.png" },
      { id: "michitron_regresa_1", character: "narrador", text: "Te vas a casa, Jorgito la estaba esperando despierto.", background: "./assets/michitron/2. Kariña sale para celebrar el contrato.png" },
      { id: "michitron_regresa_2", character: "jorgito", text: "Amor estaba preocupado por ti.", background: "./assets/michitron/2. Kariña sale para celebrar el contrato.png" },
      { id: "michitron_regresa_3", character: "karina", text: "Ay, amor, no sé para qué me esperabas. Vámonos a dormir.", background: "./assets/michitron/2. Kariña sale para celebrar el contrato.png", type: "ending", title: "Final: Regreso a Jorgito 💑🏠" },
      { id: "michitron_coquetea_0", character: "karina", text: "Wow, qué lindo nombre, mi amor. ¿Te invito a algo?", background: "./assets/michitron/4.Kariña con Kika.png" },
      { id: "michitron_coquetea_1", character: "kika", text: "Sí, lo tolero.", background: "./assets/michitron/4.Kariña con Kika.png" },
      { id: "michitron_coquetea_2", character: "narrador", text: "Pasas toda la noche con Kika hasta la madrugada.", background: "./assets/michitron/5.final Kika.png", type: "ending", title: "Final: Noche con Kika Miaus 💕✨" },
      { id: "matrimonio_0", character: "narrador", text: "Después de que Jorgito coordinara todo, por fin tienes tu vestido de novia; te sientes muy hermosa, pero estás pensativa.", background: "./assets/boda/1.Kariña se alista para el matrimonio.png" },
      { id: "matrimonio_1", character: "narrador", text: "Caminando al altar, ves a Jorgito con su traje y su panza de embarazo; te detienes un segundo.", background: "./assets/boda/2.Kariña se encuentra en el altar con Jorgito.png", type: "decision", options: [{ text: "Casarte con Jorgito", next: "matrimonio_casarse_0" }, { text: "Buscar a Richard en Brasilmiaus", next: "matrimonio_richard_0" }] },
      { id: "matrimonio_casarse_0", character: "narrador", text: "Acepta y sigues con el matrimonio y la fiesta.", background: "./assets/boda/3.Kariña se casa con Jorgito.png" },
      { id: "matrimonio_casarse_1", character: "narrador", text: "Formas un hogar con Jorgito y tu hija. Viven juntos una vida llena de amor y responsabilidad.", background: "./assets/boda/4.Kariña forma una familia con Jorgito.png", type: "ending", title: "Final: Vida familiar 👨‍👩‍👧‍👦❤️" },
      { id: "matrimonio_richard_0", character: "narrador", text: "Dejas plantado en el altar a Jorgito y vas corriendo al aeropuerto por el primer vuelo a Brasilmiaus.", background: "./assets/boda/4.Kariña se va de la boda para buscar a Richard.png" },
      { id: "matrimonio_richard_1", character: "narrador", text: "Llegas allá y le cuentas todo a Richard.", background: "./assets/boda/5.Kariña se encuentra con Richard.png" },
      { id: "matrimonio_richard_2", character: "richard", text: "Nena, la verdad no te puedo prometer algo serio, pero sí me gustaría que estuvieras conmigo y disfrutemos de la vida juntos.", background: "./assets/boda/5.Kariña se encuentra con Richard.png", type: "decision", options: [{ text: "Aceptar la propuesta de Richard", next: "matrimonio_final_richard" }, { text: "Regresar con Jorgito", next: "matrimonio_final_jorgito" }, { text: "Quedarte sola", next: "matrimonio_final_sola" }] },
      { id: "matrimonio_final_richard", character: "narrador", text: "Vives con Richard en Brasilmiaus y tienes una vida llena de lujos patrocinados por Richard, pero él insiste en ocultar tu relación.", background: "./assets/boda/6.Kariña se queda con Richard.png", type: "ending", title: "Final: Lujos ocultos 💎🌴" },
      { id: "matrimonio_final_jorgito", character: "narrador", text: "Regresas a tu hogar, pero Jorgito decide que no quiere volver a estar contigo. Sin embargo, eliges estar presente en la crianza de tu hija.", background: "./assets/boda/8.Kariña se separa de Jorgito pero está presenta con su hija.png", type: "ending", title: "Final: Madre presente 👨‍👧💕" },
      { id: "matrimonio_final_sola", character: "narrador", text: "Te vas a vivir a la montaña en una casa pequeña pero acogedora y te vuelves instructora de yoga.", background: "./assets/boda/7.Kariña se elige a si misma.png", type: "ending", title: "Final: Serenidad en la montaña 🧘‍♀️🏔️" }
    ];
  }

  getSceneById(id) { return this.scenes.find(scene => scene.id === id); }
  loadProgress() { try { const data = localStorage.getItem('progress'); if (data) return JSON.parse(data); } catch (e) { console.warn('Error leyendo progreso', e); } return { unlocked: ['embarazo'] }; }
  saveProgress() { try { localStorage.setItem('progress', JSON.stringify(this.progress)); } catch (e) { console.warn('Error guardando progreso', e); } }
  unlockNext(storyKey) { const order = ['embarazo','estadio','michitron','matrimonio']; const idx = order.indexOf(storyKey); if (idx >= 0 && idx + 1 < order.length) { const next = order[idx + 1]; if (!this.progress.unlocked.includes(next)) { this.progress.unlocked.push(next); this.saveProgress(); } } }
  isUnlocked(storyKey) { return this.progress.unlocked.includes(storyKey); }
  storyKeyFromId(sceneId) { return sceneId.split('_')[0]; }
  getCharacterColor(character) { const colors = { karina: "#FF6B7D", jorgito: "#64C864", richard: "#FFD966", kika: "#FF96C8", narrador: "#999999" }; return colors[character] || "#FFFFFF"; }
  getCharacterName(character) { const names = { karina: "Karina", jorgito: "Jorgito", richard: "Richard", kika: "Kika Miaus", narrador: "Narrador" }; return names[character] || character; }
  cancelTyping() { if (this.typingTimer !== null) { clearTimeout(this.typingTimer); this.typingTimer = null; } this.isTyping = false; if (this.typingResolve) { const pending = this.typingResolve; this.typingResolve = null; pending(); } }
  typeWriter(text, elementId, callback) { const element = document.getElementById(elementId); if (!element) { if (callback) callback(); return; } this.cancelTyping(); element.textContent = ""; element.classList.add('typing'); this.isTyping = true; let index = 0; const speed = this.typingSpeed; const nextBtn = document.querySelector('.choice-btn.next-btn'); if (nextBtn) { nextBtn.disabled = true; nextBtn.style.opacity = '0.4'; nextBtn.style.pointerEvents = 'none'; } const finish = () => { this.isTyping = false; element.classList.remove('typing'); if (nextBtn) { nextBtn.disabled = false; nextBtn.style.opacity = ''; nextBtn.style.pointerEvents = ''; } if (callback) callback(); removeListeners(); }; const type = () => { if (!this.isTyping) { finish(); return; } if (index < text.length) { element.textContent += text[index]; index++; this.typingTimer = setTimeout(type, speed); } else { finish(); } }; const skip = () => { if (this.isTyping) { this.completeText(element, text); } }; const clickHandler = () => skip(); const keyHandler = (e) => { if (this.isTyping && (e.key === ' ' || e.key === 'Enter')) { skip(); } }; const removeListeners = () => { element.removeEventListener('click', clickHandler); document.removeEventListener('keydown', keyHandler); }; element.addEventListener('click', clickHandler); document.addEventListener('keydown', keyHandler); this.typingResolve = () => { removeListeners(); finish(); }; type(); }
  completeText(element, text) { if (this.typingResolve) { const pending = this.typingResolve; this.typingResolve = null; pending(); } this.cancelTyping(); if (element) { element.textContent = text; element.classList.remove('typing'); } }
  displayScene(sceneId) { this.cancelTyping(); const scene = this.getSceneById(sceneId); if (!scene) { console.error(`Scene ${sceneId} not found`); return; } this.currentScene = sceneId; this.history.push(sceneId); const dialogElement = document.getElementById("dialogue"); const nameplateElement = document.getElementById("nameplate"); const choicesContainer = document.getElementById("choices"); const bgElement = document.getElementById("bg"); const dialoguePanel = document.querySelector(".dialogue-panel"); const endTitle = document.getElementById("end-title"); if (dialoguePanel) dialoguePanel.classList.remove('menu', 'characters', 'credits'); if (scene.background && scene.background !== this.currentBackground) { bgElement.style.backgroundImage = `url('${scene.background}')`; this.currentBackground = scene.background; } const header = document.querySelector('.main-header'); const namepl = document.getElementById('nameplate');
const dialogClasses = ['dialog-jorgito','dialog-karina','dialog-kika','dialog-richard','dialog-narrador', 'character-jorgito','character-karina','character-kika','character-richard','character-narrador'];
if (scene.type === 'menu') {
    document.body.classList.remove('story-mode');
    if (header) header.style.display = 'flex';
    if (namepl) namepl.style.display = 'none';
} else {
    document.body.classList.add('story-mode');
    if (header) header.style.display = 'none';
    if (namepl) namepl.style.display = ''; // mantener nombre de personaje
}
if (dialoguePanel) {
    dialoguePanel.classList.remove('menu','characters','credits', ...dialogClasses);
}
choicesContainer.innerHTML = "";
choicesContainer.style.visibility = "hidden"; if (scene.type === "menu") { document.body.classList.add('menu-bg'); const titleBlock = document.getElementById('menu-title-block'); if (titleBlock) titleBlock.style.display = 'block'; let decor = document.querySelector('.menu-bg-decor'); if (!decor) { decor = document.createElement('div'); decor.className = 'menu-bg-decor'; const shapes = ['♡','✦']; for (let i=0;i<20;i++){ const s = document.createElement('div'); s.className='shape'; s.textContent = shapes[Math.floor(Math.random()*shapes.length)]; s.style.top = Math.random()*100 + '%'; s.style.left = Math.random()*100 + '%'; s.style.animationDuration = 20 + Math.random()*10 + 's'; decor.appendChild(s); } document.body.appendChild(decor); } nameplateElement.textContent = ""; dialogElement.innerHTML = "<h1 class='menu-header'>✦ Historias ✦</h1>"; dialoguePanel.classList.add('menu'); const namepl = document.getElementById('nameplate'); if (namepl) namepl.style.display = 'none'; if (endTitle) endTitle.classList.remove("show"); const stories = [{ key: 'embarazo', label: 'Embarazo', start: 'embarazo_0', img: './assets/embarazo/1Jorgito se entera que está embarazado.png', desc: 'Llegas a casa con una noticia enorme sobre tu carrera y no puedes esperar a contársela a Jorgito. Pero cuando empiezan a hablar, la conversación toma un giro completamente inesperado.' }, { key: 'estadio', label: 'Estadio', start: 'estadio_0', img: './assets/estadio/1. estadio.png', desc: 'Hoy es el gran día: tus diseños finalmente llegarán al estadio. Mientras revisas que todo esté perfecto, uno de los jugadores más importantes del equipo aparece para probarse la camiseta. La conversación puede quedarse profesional… o volverse algo más interesante.' }, { key: 'michitron', label: 'Michitron', start: 'michitron_0', img: './assets/michitron/1.Haciendo la fila para miautron.png', desc: 'Después de cerrar el contrato más importante de tu carrera, sales con tus amigos a celebrar en la discoteca más famosa de la ciudad. Música, luces y risas llenan la noche. Pero entre la multitud alguien llama tu atención. ¿Te quedas con tus amigos… o sigues tu curiosidad?' }, { key: 'matrimonio', label: 'Matrimonio', start: 'matrimonio_0', img: './assets/boda/1.Kariña se alista para el matrimonio.png', desc: 'Todo está listo para el gran día. El vestido, los invitados y el altar te esperan mientras caminas hacia una de las decisiones más importantes de tu vida. Pero en el último momento, tu mente comienza a dudar. ¿Seguirás el camino planeado… o cambiarás tu destino?' }]; stories.forEach(s => { const card = document.createElement('div'); card.className = 'story-card'; const unlocked = this.isUnlocked(s.key); if (!unlocked) card.classList.add('locked'); if (unlocked) { card.addEventListener('click', () => this.displayScene(s.start)); } const imgWrapper = document.createElement('div'); imgWrapper.className = 'img-wrapper'; const img = document.createElement('img'); img.src = s.img; img.alt = s.label; imgWrapper.appendChild(img); const overlayGrad = document.createElement('div'); overlayGrad.className = 'img-overlay'; imgWrapper.appendChild(overlayGrad); const badge = document.createElement('div'); badge.className = 'play-badge'; badge.textContent = '▶ Jugar'; imgWrapper.appendChild(badge); card.appendChild(imgWrapper); const content = document.createElement('div'); content.className = 'card-content'; const titleEl = document.createElement('div'); titleEl.className = 'card-title'; titleEl.textContent = s.label; content.appendChild(titleEl); const descEl = document.createElement('div'); descEl.className = 'card-desc'; descEl.textContent = s.desc; content.appendChild(descEl); card.appendChild(content); if (!unlocked) { const lockOverlay = document.createElement('div'); lockOverlay.className = 'lock-overlay'; lockOverlay.innerHTML = '<div class="lock-icon">🔒</div><div class="lock-text">Próximamente</div>'; card.appendChild(lockOverlay); } choicesContainer.appendChild(card); }); choicesContainer.classList.add('stories-menu-grid'); choicesContainer.style.visibility = "visible"; } else { document.body.classList.remove('menu-bg'); const titleBlock = document.getElementById('menu-title-block'); if (titleBlock) titleBlock.style.display = 'none'; const decorEl = document.querySelector('.menu-bg-decor'); if (decorEl) decorEl.remove(); choicesContainer.classList.remove('stories-menu-grid'); } if (scene.type === "ending") { const characterKey = scene.character ? scene.character.toLowerCase() : 'narrador'; ['jorgito','karina','kika','richard','narrador'].forEach(c => dialoguePanel.classList.remove(`dialog-${c}`, `character-${c}`)); dialoguePanel.classList.add(`dialog-${characterKey}`); nameplateElement.textContent = scene.character ? this.getCharacterName(scene.character) : "Final"; if (endTitle && scene.title) { endTitle.textContent = scene.title; endTitle.classList.add("show"); } choicesContainer.style.visibility = "visible"; const btn = document.createElement("button"); btn.className = "choice-btn next-btn"; btn.textContent = "Volver al menú"; btn.disabled = true; btn.style.opacity = "0.4"; btn.style.pointerEvents = "none"; btn.onclick = () => { const storyKey = this.storyKeyFromId(sceneId); this.unlockNext(storyKey); this.currentScene = 0; if (endTitle) endTitle.classList.remove("show"); this.displayScene("menu"); }; choicesContainer.appendChild(btn); this.typeWriter(scene.text, 'dialogue', () => { btn.disabled = false; btn.style.opacity = ""; btn.style.pointerEvents = ""; }); } else if (scene.type === "characters") {
    document.body.classList.remove('menu-bg');
    const decorEl = document.querySelector('.menu-bg-decor');
    if (decorEl) decorEl.remove();
    const titleBlock = document.getElementById('menu-title-block');
    if (titleBlock) titleBlock.style.display = 'none';
    dialoguePanel.classList.add('characters');
    if (header) header.style.display = 'flex';
    if (namepl) namepl.style.display = 'none';
    if (endTitle) endTitle.classList.remove("show");
    dialogElement.innerHTML = '<h2 class="characters-title">Personajes</h2>';
    const charactersGrid = document.createElement('div');
    charactersGrid.className = 'characters-grid';
    const characters = [{ name: 'Kariña', desc: 'Diseñadora ambiciosa con un estilo único. Sus decisiones cambian el rumbo de sus historias.' }, { name: 'Jorgito', desc: 'Pareja de Kariña con una revelación inesperada que sacude la relación.' }, { name: 'Richard', desc: 'Jugador estrella que cambia el rumbo de la historia con su encanto.' }, { name: 'Kika Miaus', desc: 'Una presencia misteriosa en la noche de Michitron que despierta nuevas emociones.' }];
    characters.forEach(char => { const card = document.createElement('div'); card.className = 'character-card'; card.innerHTML = '<div><div class="char-name">' + char.name + '</div><div class="char-desc">' + char.desc + '</div></div>'; charactersGrid.appendChild(card); });
    dialogElement.appendChild(charactersGrid);
    const backBtn = document.createElement('button');
    backBtn.className = 'choice-btn';
    backBtn.textContent = '← Volver';
    backBtn.onclick = () => window.novel.displayScene('menu');
    choicesContainer.innerHTML = '';
    choicesContainer.appendChild(backBtn);
    choicesContainer.style.visibility = 'visible';
} else if (scene.type === "credits") {
    document.body.classList.remove('menu-bg');
    const decorEl = document.querySelector('.menu-bg-decor');
    if (decorEl) decorEl.remove();
    const titleBlock = document.getElementById('menu-title-block');
    if (titleBlock) titleBlock.style.display = 'none';
    dialoguePanel.classList.add('credits');
    if (header) header.style.display = 'flex';
    if (namepl) namepl.style.display = 'none';
    if (endTitle) endTitle.classList.remove("show");
    const creditsCard = document.createElement('div');
    creditsCard.className = 'credits-card';
    creditsCard.innerHTML = '<h2>Créditos</h2><div class="credits-divider"></div><p class="credits-subtitle">Proyecto creado por:</p><div class="credits-people"><div class="credit-name">Nicolás Aguiar</div><div class="credit-name">Sofia Miranda</div><div class="credit-name">Daniela Garzón</div></div><div class="credits-divider"></div><p style="color:#999; font-size:0.85rem; margin-top:20px;">Gatos Cachones © 2026</p>';
    dialogElement.innerHTML = '';
    dialogElement.appendChild(creditsCard);
    const backBtn = document.createElement('button');
    backBtn.className = 'choice-btn';
    backBtn.textContent = '← Volver';
    backBtn.onclick = () => window.novel.displayScene('menu');
    choicesContainer.innerHTML = '';
    choicesContainer.appendChild(backBtn);
    choicesContainer.style.visibility = 'visible';
} else if (scene.type === "decision") {
    nameplateElement.textContent = scene.character ? this.getCharacterName(scene.character) : "Decisión";
    const characterKey = scene.character ? scene.character.toLowerCase() : 'narrador';
    ['jorgito','karina','kika','richard','narrador'].forEach(c => dialoguePanel.classList.remove(`dialog-${c}`, `character-${c}`));
    dialoguePanel.classList.add(`dialog-${characterKey}`);
    if (endTitle) endTitle.classList.remove("show");
    choicesContainer.style.visibility = "visible";
    scene.options.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.textContent = option.text;
        btn.onclick = () => this.displayScene(option.next);
        choicesContainer.appendChild(btn);
    });
    this.typeWriter(scene.text, 'dialogue');
} else {
    nameplateElement.textContent = scene.character ? this.getCharacterName(scene.character) : "Narrador";
    const characterKey = scene.character ? scene.character.toLowerCase() : 'narrador';
    ['jorgito','karina','kika','richard','narrador'].forEach(c => dialoguePanel.classList.remove(`dialog-${c}`, `character-${c}`));
    dialoguePanel.classList.add(`dialog-${characterKey}`);
    if (endTitle) endTitle.classList.remove("show");
    let nextSceneId = null;
    const currentStory = sceneId.split('_')[0];
    for (let i = 0; i < this.scenes.length; i++) {
        if (this.scenes[i].id === sceneId) {
            if (i + 1 < this.scenes.length && this.scenes[i + 1].id.split('_')[0] === currentStory) {
                nextSceneId = this.scenes[i + 1].id;
            }
            break;
        }
    }
    choicesContainer.style.visibility = "visible";
    let nextBtn = null;
    if (nextSceneId) {
        nextBtn = document.createElement("button");
        nextBtn.className = "choice-btn next-btn";
        nextBtn.textContent = "Siguiente";
        nextBtn.disabled = true;
        nextBtn.style.opacity = "0.4";
        nextBtn.style.pointerEvents = "none";
        nextBtn.onclick = () => this.displayScene(nextSceneId);
        choicesContainer.appendChild(nextBtn);
    }
    this.typeWriter(scene.text, 'dialogue', () => {
        if (nextBtn) {
            nextBtn.disabled = false;
            nextBtn.style.opacity = "";
            nextBtn.style.pointerEvents = "";
        }
    });
} }
  hexToRgb(hex) { const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex); return result ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)] : [153, 153, 153]; }
  handleScreenClick() { if (this.isTyping) { const dialogElement = document.getElementById("dialogue"); const scene = this.getSceneById(this.currentScene); if (scene) { this.completeText(dialogElement, scene.text); } } }
}
// DEV: limpiar progreso al recargar en desarrollo
if (window.location.hostname === 'localhost' || 
    window.location.hostname === '127.0.0.1') {
    localStorage.removeItem('progress');
}

document.addEventListener("DOMContentLoaded", () => {
  const novel = new VisualNovel();
  novel.displayScene("menu");
  const screenGame = document.getElementById("screen-game");
  if (screenGame) {
    screenGame.addEventListener("click", () => novel.handleScreenClick());
  }
  // Créditos del menú
  const botonCreditos = document.getElementById('boton-creditos');
  const creditosScreen = document.getElementById('creditos-screen');
  const volverMenu = document.getElementById('volver-menu');

  if (botonCreditos && creditosScreen && volverMenu) {
    botonCreditos.addEventListener('click', (e) => {
      e.preventDefault();
      creditosScreen.classList.remove('hidden');
      // ocultar juego/mode menu al mostrar créditos
      const app = document.getElementById('app');
      if (app) app.style.display = 'none';
      document.body.classList.add('story-mode');
    });

    volverMenu.addEventListener('click', () => {
      creditosScreen.classList.add('hidden');
      const app = document.getElementById('app');
      if (app) app.style.display = '';
      document.body.classList.remove('story-mode');
      novel.displayScene('menu');
    });
  }
  window.novel = novel;
});