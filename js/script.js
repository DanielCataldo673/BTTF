// BLOQUE 1: VARIABLES GLOBALES
let bttfData = {};
let votes = { up: 8847, down: 12 };
let visitorCount = 1337;
let currentQuizQuestion = 0;
let quizScore = 0;
let gameScore = 0;
let gameInterval = null;
let deloreanPosition = 50;
let achievements = {
  visitor: false,
  voter: false,
  quizMaster: false,
  gamer: false,
};

/* Propósito: Almacena el estado global de la aplicación
    • bttfData: Contiene todos los datos de películas, actores, galería y preguntas del quiz 
    • votes: Sistema de votación (upvotes y downvotes) 
    • visitorCount: Contador de visitantes 
    • Variables del quiz: posición actual y puntuación 
    • Variables del juego: puntuación, intervalo de actualización y posición del DeLorean 
    • achievements: Sistema de logros desbloqueables 
 */

// BLOQUE 2: CARGA DE DATOS
async function loadData() {
  try {
    const response = await fetch("./data/contenido.json");
    if (!response.ok) {
      throw new Error("No se pudo cargar el archivo JSON");
    }
    bttfData = await response.json();
    console.log("Datos cargados:", bttfData);
    initializeApp();
  } catch (error) {
    console.error("Error cargando datos:", error);
    showNotification(
      "⚠️ Error al cargar datos. Verifica que el archivo data/contenido.json existe."
    );
    // Usar datos de ejemplo si falla
    useFallbackData();
  }
}

function useFallbackData() {
  bttfData = {
    movies: [
      {
        id: 1,
        title: "Volver al Futuro",
        year: 1985,
        rating: 8.5,
        budget: 19000000,
        revenue: 381109762,
        overview:
          "El adolescente Marty McFly es accidentalmente enviado desde 1985 a 1955 en una máquina del tiempo DeLorean inventada por su amigo, el científico excéntrico Doc Emmett Brown. Al llegar, interfiere en el primer encuentro de sus padres, Lorraine y George, poniendo en peligro su propia existencia. Ahora, debe asegurarse de que se enamoren para salvar su futuro, mientras busca la manera de que Doc de 1955 lo ayude a regresar a su época.",
        poster: "img/pelis/vaf 1.png",
      },
      {
        id: 2,
        title: "Volver al Futuro II",
        year: 1989,
        rating: 7.8,
        budget: 40000000,
        revenue: 331950002,
        overview:
          "Doc Brown regresa de 2015 para llevar a Marty y a Jennifer al futuro para evitar que su hijo sea encarcelado. Sin embargo, un envejecido Biff Tannen, tras robar la máquina del tiempo, usa un almanaque deportivo para hacerse millonario en el pasado. Cuando Marty y Doc vuelven a 1985, descubren un presente distópico. Deben viajar de nuevo a 1955 para evitar que Biff se entregue el almanaque sin alterar el pasado que ya cambiaron en la primera película.",
        poster: "img/pelis/vaf 2.png",
      },
      {
        id: 3,
        title: "Volver al Futuro III",
        year: 1990,
        rating: 7.4,
        budget: 40000000,
        revenue: 244527583,
        overview:
          "Tras quedar Doc atrapado en 1885, Marty viaja al Salvaje Oeste para rescatarlo de ser asesinado por Buford 'Mad Dog' Tannen. Una vez allí, descubre que Doc se ha enamorado de la maestra Clara Clayton, lo que amenaza con impedir su regreso. Marty debe convencer a Doc de volver a su época y encontrar una forma de que el DeLorean alcance las 88 millas por hora para viajar en el tiempo, antes de que el duelo con 'Mad Dog' ponga fin a sus vidas.",
        poster: "img/pelis/vaf 3.png",
      },
    ],

    actors: [
      {
        name: "Michael J. Fox",
        character: "Marty McFly",
        image: "img/actors/fox.jpeg",
      },
      {
        name: "Christopher Lloyd",
        character: "Dr. Emmett Brown",
        image: "img/actors/lloyd.webp",
      },
      {
        name: "Lea Thompson",
        character: "Lorraine Baines-McFly",
        image: "img/actors/lea.jpeg",
      },
      {
        name: "Crispin Glover",
        character: "George McFly",
        image: "img/actors/crispin.webp",
      },
      {
        name: "Thomas F. Wilson",
        character: "Biff Tannen",
        image: "img/actors/wilson.jpeg",
      },
      {
        name: "Claudia Wells",
        character: "Jennifer Parker",
        image: "img/actors/wells.jpeg",
      },
      {
        name: "James Tolkan",
        character: "Mr. Strickland",
        image: "img/actors/james.jpg",
      },
      {
        name: "Tiger (Parte I), Freddie (Parte II)",
        character: "Einstein (el perro)",
        image: "img/actors/Einstein.webp",
      },
    ],
    gallery: [
      {
        id: 1,
        image: "img/gallery/delorean.jpg",
        title: "DeLorean",
        description: "La máquina del tiempo",
      },
      {
        id: 2,
        image: "img/gallery/torre.webp",
        title: "Torre",
        description: "Torre del reloj",
      },
      {
        id: 3,
        image: "img/gallery/eric.webp",
        title: "Eric Stoltz",
        description:
          "Imagen del actor Eric Stoltz caracterizando a Marty para una escena de la película Back to the Future",
      },
      {
        id: 4,
        image: "img/gallery/Buford.webp",
        title: "Buford",
        description: "Buford Perro Salvaje Tannen",
      },
      {
        id: 5,
        image: "img/gallery/Doc_Marty.webp",
        title: "Doc y Marty",
        description:
          "Imagen de la fotografía del Dr. Emmett Brown y Marty McFly frente al nuevo reloj del juzgado en 1885 vista en el videojuego Back to the Future: The Game.",
      },
      {
        id: 6,
        image: "img/gallery/Torre_Eiffel.webp",
        title: "Torre Eiffel",
        description:
          "Imagen del Dr. Emmett Brown posando junto a la Torre Eiffel con un trozo de pollo frito. Proveniente de una de las fotos del restaurante Doc Brown's Chicken.",
      },
    ],
    quizQuestions: [
      {
        question: "¿Velocidad del DeLorean?",
        options: ["75 MPH", "88 MPH", "95 MPH", "100 MPH"],
        correct: 1,
      },
      {
        question: "¿Año de estreno?",
        options: ["1984", "1985", "1986", "1987"],
        correct: 1,
      },
      {
        question:
          "¿Qué componente esencial inventado por Doc Brown hace posible el viaje en el tiempo?",
        options: [
          "El convertidor de energía",
          "El condensador de flujo",
          "El motor de plasma",
          "El generador de fusión",
        ],
        correct: 1,
      },
      {
        question:
          "¿Qué combustible necesitaba el DeLorean para el primer viaje?",
        options: [
          "Gasolina sin plomo",
          "Plutonio",
          "Uranio enriquecido",
          "Electricidad",
        ],
        correct: 1,
      },
      {
        question: "¿Quién es el director de las tres películas de la trilogía?",
        options: [
          "Steven Spielberg",
          "George Lucas",
          "Robert Zemeckis",
          "Bob Gale",
        ],
        correct: 2,
      },
      {
        question:
          "¿Qué personaje fue interpretado inicialmente por Eric Stoltz?",
        options: [
          "Dr. Emmett Brown",
          "George McFly",
          "Marty McFly",
          "Biff Tannen",
        ],
        correct: 2,
      },
      {
        question:
          "¿A qué año viaja Marty en el primer viaje exitoso en el tiempo?",
        options: ["1955", "1965", "1975", "2015"],
        correct: 0,
      },
      {
        question:
          "¿Qué fecha específica visita Marty en *Volver al Futuro II*?",
        options: [
          "21 de octubre de 2015",
          "5 de noviembre de 2015",
          "12 de noviembre de 1955",
          "26 de octubre de 1985",
        ],
        correct: 0,
      },
      {
        question: "¿Cuál es el nombre original del centro comercial?",
        options: [
          "Lone Pine Mall",
          "Twin Pines Mall",
          "Baines Mall",
          "Hill Valley Mall",
        ],
        correct: 1,
      },
      {
        question:
          "¿Cómo consigue Doc Brown la energía para devolver a Marty a 1985 en la primera película?",
        options: [
          "Con la energía del Sol",
          "Con un generador industrial",
          "Con un rayo",
          "Con el reactor de fusión",
        ],
        correct: 2,
      },
      {
        question:
          "¿Qué nombre utiliza Marty McFly en 1885 (*Volver al Futuro III*)?",
        options: [
          "Billy Zane",
          "Clint Eastwood",
          "Seamus McFly",
          "Marty McFly Jr.",
        ],
        correct: 1,
      },
      {
        question: "¿Qué actor interpreta a Biff Tannen y sus parientes?",
        options: [
          "James Tolkan",
          "Thomas F. Wilson",
          "Crispin Glover",
          "Marc McClure",
        ],
        correct: 1,
      },
      {
        question: "¿Cuál es el nombre del perro de Doc Brown en 1985?",
        options: ["Copernicus", "Tesla", "Einstein", "Plutón"],
        correct: 2,
      },
      {
        question:
          "En *Volver al Futuro II*, ¿qué objeto compra Biff en 2015 para cambiar el pasado?",
        options: [
          "Una máquina del tiempo",
          "Un almanaque deportivo",
          "Un coche volador",
          "Un holograma de tiburón",
        ],
        correct: 1,
      },
      {
        question:
          "¿Cuál es el tema principal que toca la banda de Marty en la audición?",
        options: [
          "Johnny B. Goode",
          "Earth Angel",
          "The Power of Love",
          "Back in Time",
        ],
        correct: 2,
      },
    ],
  };
  initializeApp();
}

/* Propósito: Carga el archivo JSON con los datos de la wiki
    • Intenta cargar contenido.json desde la carpeta data/ 
    • Si falla, usa datos de respaldo hardcodeados en el código 
    • Después de cargar los datos, inicializa la aplicación  */

// BLOQUE 3: INICIALIZACIÓN
function initializeApp() {
  initParticles();
  loadInfoBox();
  loadStats();
  loadMovies();
  loadGallery();
  loadActors();
  startQuiz();
  updateClock();
  updateCountdown();
  updateVisitors();
  updateAchievements();
  setupKeyboard();
  showNotification("¡Bienvenido a VAF Wiki! ⚡");
  unlockAchievement("visitor");
}
/* Propósito: Ejecuta todas las funciones necesarias para iniciar la aplicación
    • Carga todas las secciones de la página 
    • Inicia animaciones y contadores 
    • Muestra notificación de bienvenida 
    • Desbloquea el primer logro automáticamente  */

// BLOQUE 4: EFECTOS VISUALES
function initParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.top = Math.random() * 100 + "%";
    p.style.animationDelay = Math.random() * 6 + "s";
    container.appendChild(p);
  }
}

/* Propósito: Crea 30 partículas animadas en el fondo
    • Genera elementos <div> con posiciones aleatorias 
    • Añade delays aleatorios para que no se muevan todas sincronizadas 
    • Crea un efecto visual atmosférico  */

// BLOQUE 5: CONTADORES Y RELOJES
function updateClock() {
  const elem = document.getElementById("timeDisplay");
  if (!elem) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");
  elem.textContent = `${h}:${m}:${s}`;
  setTimeout(updateClock, 1000);
}

// Cuenta regresiva
function updateCountdown() {
  const elem = document.getElementById("countdownTimer");
  if (!elem) return;

  const target = new Date(new Date().getFullYear(), 9, 21);
  if (target < new Date()) target.setFullYear(target.getFullYear() + 1);

  setInterval(() => {
    const diff = target - new Date();
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    elem.textContent = `${String(d).padStart(3, "0")}:${String(h).padStart(
      2,
      "0"
    )}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }, 1000);
}

// Contador de visitantes
function updateVisitors() {
  const elem = document.getElementById("visitors");
  if (!elem) return;
  setInterval(() => {
    visitorCount += Math.floor(Math.random() * 3);
    elem.textContent = visitorCount.toLocaleString();
  }, 5000);
}

/* Propósito: Actualiza contadores en tiempo real
    • updateClock(): Muestra la hora actual, se actualiza cada segundo 
    • updateCountdown(): Cuenta regresiva hasta el 21 de octubre (fecha icónica de BTTF) 
    • updateVisitors(): Simula un contador de visitantes que aumenta aleatoriamente cada 5 segundos  */

// BLOQUE 6: CARGA DE CONTENIDO - INFO BOX
function loadInfoBox() {
  const elem = document.getElementById("infoBox");
  if (!elem || !bttfData.movies || bttfData.movies.length === 0) return;

  const m = bttfData.movies[0];
  elem.innerHTML = `
        <img src="${m.poster}" alt="${m.title}">
        <table>
            <tr><td>🎬 Título</td><td>${m.title}</td></tr>
            <tr><td>📅 Año</td><td>${m.year}</td></tr>
            <tr><td>⭐ Rating</td><td>${m.rating}/10</td></tr>
            <tr><td>💰 Presupuesto</td><td>$${(m.budget / 1000000).toFixed(
              0
            )}M</td></tr>
            <tr><td>💵 Recaudación</td><td>$${(m.revenue / 1000000).toFixed(
              0
            )}M</td></tr>
        </table>
    `;
}

/* Propósito: Muestra información destacada de la  película
    • Crea una tabla con datos clave 
    • Formatea los valores monetarios en millones  */

// BLOQUE 7: ESTADÍSTICAS
function loadStats() {
  const elem = document.getElementById("statsGrid");
  if (!elem || !bttfData.movies) return;

  const total = bttfData.movies.reduce((s, m) => s + m.revenue, 0);
  const avg = (
    bttfData.movies.reduce((s, m) => s + m.rating, 0) / bttfData.movies.length
  ).toFixed(1);
  elem.innerHTML = `
        <div class="stat-box"><div class="stat-number">$${(
          total / 1000000
        ).toFixed(0)}M</div><div class="stat-label">Recaudación</div></div>
        <div class="stat-box"><div class="stat-number">${avg}</div><div class="stat-label">Rating Promedio</div></div>
        <div class="stat-box"><div class="stat-number">${
          bttfData.movies.length
        }</div><div class="stat-label">Películas</div></div>
        <div class="stat-box"><div class="stat-number">35+</div><div class="stat-label">Años</div></div>
    `;
}

/* Propósito: Calcula y muestra estadísticas agregadas de toda la trilogía
    • Suma total de recaudación 
    • Calcula rating promedio 
    • Cuenta número de películas 
    • Muestra cuadros estadísticos visuales  */

// BLOQUE 8: PELÍCULAS
function loadMovies() {
  const elem = document.getElementById("movieCards");
  if (!elem || !bttfData.movies) return;

  elem.innerHTML = bttfData.movies
    .map(
      (m) => `
        <div class="movie-card" onclick="alert('${m.title}\\n\\n${
        m.overview
      }')">
            <img src="${m.poster}" alt="${m.title}">
            <h3>${m.title}</h3>
            <p><strong>📅</strong> ${m.year}</p>
            <p><strong>⭐</strong> ${m.rating}/10</p>
            <div class="progress-bar"><div class="progress-fill" style="width:${
              m.rating * 10
            }%">${m.rating}</div></div>
        </div>
    `
    )
    .join("");
}

/* Propósito: Genera tarjetas para cada película de la trilogía
    • Crea HTML dinámicamente usando map() 
    • Al hacer clic, muestra un alert con la sinopsis 
    • Incluye barra de progreso visual basada en el rating  */

// BLOQUE 9: GALERÍA
function loadGallery() {
  const elem = document.getElementById("gallery");
  if (!elem || !bttfData.gallery) return;

  elem.innerHTML = bttfData.gallery
    .map(
      (g) => `
        <div class="gallery-item" onclick="openLightbox(${g.id})">
            <img src="${g.image}" alt="${g.title}">
            <div class="gallery-caption">
                <h3>${g.title}</h3>
                <p>${g.description}</p>
            </div>
        </div>
    `
    )
    .join("");
}

// Abrir lightbox
function openLightbox(id) {
  if (!bttfData.gallery) return;
  const g = bttfData.gallery.find((x) => x.id === id);
  if (!g) return;

  document.getElementById("lightboxImg").src = g.image;
  document.getElementById(
    "lightboxCaption"
  ).innerHTML = `<h3>${g.title}</h3><p>${g.description}</p>`;
  document.getElementById("lightbox").style.display = "flex";
}

// Cerrar lightbox
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

/* Propósito: Sistema de galería de imágenes con lightbox
    • loadGallery(): Crea miniaturas de cada imagen 
    • openLightbox(): Abre modal con imagen ampliada al hacer clic 
    • closeLightbox(): Cierra el modal  */

// BLOQUE 10: ACTORES
function loadActors() {
  const elem = document.getElementById("actorGrid");
  if (!elem || !bttfData.actors) return;

  elem.innerHTML = bttfData.actors
    .map(
      (a) => `
        <div class="actor-card">
            <a href="${a.image}" target="_blank">
                <img src="${a.image}" alt="${a.name}">
            </a>
            <h3>${a.name}</h3>
            <p>${a.character}</p>
        </div>
    `
    )
    .join("");
}

/* Propósito: Muestra el elenco principal
    • Crea tarjetas con foto, nombre del actor y personaje 
    • Las imágenes son clicables y abren en nueva pestaña  */

//BLOQUE 11: SISTEMA DE QUIZ (5 funciones)
function startQuiz() {
  if (!bttfData.quizQuestions || bttfData.quizQuestions.length === 0) return;
  currentQuizQuestion = 0;
  quizScore = 0;
  showQuestion();
}

// Quiz - Mostrar pregunta
function showQuestion() {
  if (!bttfData.quizQuestions) return;

  if (currentQuizQuestion >= bttfData.quizQuestions.length) {
    showQuizResults();
    return;
  }
  const q = bttfData.quizQuestions[currentQuizQuestion];
  document.getElementById("quizQuestion").textContent = `Pregunta ${
    currentQuizQuestion + 1
  }: ${q.question}`;
  document.getElementById("quizOptions").innerHTML = q.options
    .map(
      (o, i) => `
        <div class="quiz-option" onclick="selectAnswer(${i})">${o}</div>
    `
    )
    .join("");
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("restartBtn").style.display = "none";
  document.getElementById("quizScore").textContent = "";
}

// Quiz - Seleccionar respuesta
function selectAnswer(i) {
  const q = bttfData.quizQuestions[currentQuizQuestion];
  const opts = document.querySelectorAll(".quiz-option");
  opts.forEach((o) => (o.style.pointerEvents = "none"));
  if (i === q.correct) {
    opts[i].classList.add("correct");
    quizScore++;
    showNotification("¡Correcto! ⚡");
  } else {
    opts[i].classList.add("incorrect");
    opts[q.correct].classList.add("correct");
    showNotification("Incorrecto");
  }
  document.getElementById("nextBtn").style.display = "block";
}

// Quiz - Siguiente pregunta
function nextQuestion() {
  currentQuizQuestion++;
  showQuestion();
}

// Quiz - Mostrar resultados
function showQuizResults() {
  const pct = ((quizScore / bttfData.quizQuestions.length) * 100).toFixed(0);
  document.getElementById("quizQuestion").textContent = "¡Completado!";
  document.getElementById("quizOptions").innerHTML = "";
  document.getElementById("quizScore").innerHTML = `
        <div style="font-size:48px">${quizScore}/${bttfData.quizQuestions.length}</div>
        <div>${pct}% correcto</div>
    `;
  document.getElementById("restartBtn").style.display = "block";
  if (pct == 100) unlockAchievement("quizMaster");
}

// Quiz - Reiniciar
function restartQuiz() {
  startQuiz();
}

/* Propósito: Sistema completo de trivia/quiz
    • startQuiz(): Reinicia contadores e inicia 
    • showQuestion(): Muestra pregunta actual con opciones 
    • selectAnswer(): Valida respuesta, muestra feedback visual 
    • nextQuestion(): Avanza a siguiente pregunta 
    • showQuizResults(): Muestra puntuación final, desbloquea logro si es 100% 
    • restartQuiz(): Reinicia el quiz 
 */

// BLOQUE 12: CALCULADORA DE VIAJES
function calculateTimeTravel() {
  const date = document.getElementById("dateInput").value;
  if (!date) {
    showNotification("⚠️ Ingresa una fecha");
    return;
  }
  const target = new Date(date);
  const diff = Math.abs(target - new Date());
  const days = Math.ceil(diff / 86400000);
  document.getElementById(
    "calcDisplay"
  ).textContent = `Destino: ${target.toLocaleDateString()}`;
  document.getElementById("calcResult").innerHTML = `
        ⚡ Días: ${days}<br>
        💡 Energía: 1.21 GW<br>
        🚗 Velocidad: 88 MPH
    `;
  createConfetti();
}

/* Propósito: Calcula datos de un viaje temporal ficticio
    • Lee una fecha ingresada por el usuario 
    • Calcula días de diferencia con el presente 
    • Muestra datos temáticos de BTTF (energía, velocidad) 
    • Lanza animación de confetti  */

// BLOQUE 13: MINI-JUEGO (8 funciones)
function startGame() {
  if (gameInterval) {
    stopGame();
    return;
  }

  gameScore = 0;
  const scoreElem = document.getElementById("gameScore");
  const btnElem = document.getElementById("startGameBtn");

  if (scoreElem) scoreElem.textContent = "Puntos: 0";
  if (btnElem) btnElem.textContent = "⏸️ Pausar";

  gameInterval = setInterval(() => {
    createObstacle();
    gameScore += 10;
    if (scoreElem) scoreElem.textContent = `Puntos: ${gameScore}`;
    if (gameScore >= 200) unlockAchievement("gamer");
  }, 2000);

  showNotification("🎮 ¡Juego iniciado! Usa las flechas ⬅️➡️");
}

// Juego - Detener
function stopGame() {
  if (gameInterval) {
    clearInterval(gameInterval);
    gameInterval = null;
    const btnElem = document.getElementById("startGameBtn");
    if (btnElem) btnElem.textContent = "▶️ Iniciar";
    showNotification("⏸️ Juego pausado");
  }
}

// Juego - Game Over
function gameOver() {
  stopGame();
  const finalScore = gameScore;
  showNotification(`💥 ¡Game Over! Puntos finales: ${finalScore}`);

  // Limpiar obstáculos
  const canvas = document.getElementById("gameCanvas");
  if (canvas) {
    const obstacles = canvas.querySelectorAll(".game-obstacle");
    obstacles.forEach((obs) => obs.remove());
  }
}

// Juego - Crear obstáculo
function createObstacle() {
  const canvas = document.getElementById("gameCanvas");
  if (!canvas) return;

  const obs = document.createElement("div");
  obs.className = "game-obstacle";
  obs.style.left = Math.random() * (canvas.offsetWidth - 50) + "px";
  obs.textContent = "😈";
  canvas.appendChild(obs);

  // Verificar colisiones cada 50ms mientras cae
  const collisionCheck = setInterval(() => {
    if (!obs.parentElement) {
      clearInterval(collisionCheck);
      return;
    }

    if (checkCollision(obs)) {
      clearInterval(collisionCheck);
      obs.remove();
      gameOver();
    }
  }, 50);

  // Remover después de 3 segundos si no hubo colisión
  setTimeout(() => {
    clearInterval(collisionCheck);
    if (obs.parentElement) obs.remove();
  }, 3000);
}

// Juego - Detectar colisión
function checkCollision(obstacle) {
  const delorean = document.getElementById("delorean");
  if (!delorean || !obstacle) return false;

  const dRect = delorean.getBoundingClientRect();
  const oRect = obstacle.getBoundingClientRect();

  // Detectar si los rectángulos se superponen
  const collision = !(
    dRect.right < oRect.left ||
    dRect.left > oRect.right ||
    dRect.bottom < oRect.top ||
    dRect.top > oRect.bottom
  );

  return collision;
}

// Juego - Mover izquierda
function moveLeft() {
  deloreanPosition = Math.max(0, deloreanPosition - 10);
  const elem = document.getElementById("delorean");
  if (elem) elem.style.left = deloreanPosition + "%";
}

// Juego - Mover derecha
function moveRight() {
  deloreanPosition = Math.min(90, deloreanPosition + 10);
  const elem = document.getElementById("delorean");
  if (elem) elem.style.left = deloreanPosition + "%";
}

// Configurar teclado
function setupKeyboard() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") moveLeft();
    if (e.key === "ArrowRight") moveRight();
  });
}

/* Propósito: Juego de esquivar obstáculos
    • startGame(): Inicia el juego, genera obstáculos cada 2s, suma puntos 
    • stopGame(): Pausa el juego 
    • gameOver(): Termina el juego y limpia obstáculos 
    • createObstacle(): Crea enemigos que caen desde arriba 
    • checkCollision(): Detecta si el DeLorean choca con obstáculos 
    • moveLeft/Right(): Mueve el DeLorean horizontalmente 
    • setupKeyboard(): Configura controles de teclado (flechas) 
 */

// BLOQUE 14: VOTACIÓN
function vote(type) {
  votes[type]++;
  const elem = document.getElementById(type === "up" ? "upvotes" : "downvotes");
  if (elem) elem.textContent = votes[type];
  showNotification("¡Voto registrado! ✅");
  unlockAchievement("voter");
}

/* Propósito: Sistema de votación upvote/downvote
    • Incrementa contador según el tipo de voto 
    • Actualiza el display 
    • Desbloquea logro de votante  */

// BLOQUE 15: MODAL DE COMPARACIÓN
function showModal() {
  if (!bttfData.movies) return;

  document.getElementById("modalBody").innerHTML = `
        <table class="comparison-table">
            <tr><th>Película</th><th>Año</th><th>Rating</th><th>Recaudación</th></tr>
            ${bttfData.movies
              .map(
                (m) => `
                <tr><td>${m.title}</td><td>${m.year}</td><td>⭐${
                  m.rating
                }</td><td>$${(m.revenue / 1000000).toFixed(0)}M</td></tr>
            `
              )
              .join("")}
        </table>
    `;
  document.getElementById("movieModal").style.display = "block";
}

// Modal - Cerrar
function closeModal() {
  document.getElementById("movieModal").style.display = "none";
}

/* Propósito: Modal popup con tabla comparativa de películas
    • Genera tabla dinámica con datos de las 3 películas 
    • Control de apertura/cierre del modal  */

// BLOQUE 16: NOTIFICACIONES
function showNotification(msg) {
  const n = document.createElement("div");
  n.className = "notification";
  n.textContent = msg;
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 3000);
}

/* Propósito: Sistema de notificaciones toast
    • Crea elemento de notificación temporal 
    • Se autodestruye después de 3 segundos  */

// BLOQUE 17: FUNCIONES DE UTILIDAD
function randomFact() {
  const facts = [
    "⚡ 1.21 Gigavatios de energía",
    "🎬 Rechazada por 40 estudios",
    "🚗 88 MPH para viajar",
    "🎸 Johnny B. Goode en 1955",
    "💰 $957M recaudación total",
    "🕰️ La máquina del tiempo era una nevera en el primer borrador",
    "🐶 El primer viajero temporal fue el perro Einstein",
    "👕 La marca Nike diseñó las zapatillas futuristas de Marty (Air Mag)",
    "🎥 El final original de la primera película era una prueba atómica",
    "🌳 El centro comercial pasó de 'Pinos Gemelos' a 'Pino Solitario'",
  ];
  showNotification(facts[Math.floor(Math.random() * facts.length)]);
}

// Tema oscuro
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  showNotification(
    isDark ? "🌙 Modo oscuro activado" : "☀️ Modo claro activado"
  );
}

// Sonido
function playSound() {
  createConfetti();
  showNotification("⚡⚡⚡ ¡1.21 GIGAVATIOS! ⚡⚡⚡");
}

// 88 MPH
function trigger88MPH() {
  createConfetti();
  showNotification("🚗💨 ¡VIAJANDO A 88 MPH!");
}

// Confetti
function createConfetti() {
  const colors = ["#ffd700", "#667eea", "#764ba2"];
  for (let i = 0; i < 30; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "%";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animation = "confettiFall 3s linear";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3000);
  }
}

/* Propósito: Funciones de entretenimiento y UX
    • randomFact(): Muestra curiosidad aleatoria 
    • toggleTheme(): Alterna entre modo claro/oscuro 
    • playSound(): Efecto de sonido (realmente solo confetti) 
    • trigger88MPH(): Efecto especial temático 
    • createConfetti(): Animación de confetti cayendo  */

// BLOQUE 18: SISTEMA DE LOGROS
function unlockAchievement(key) {
  if (achievements[key]) return;
  achievements[key] = true;
  showNotification(`🏆 ¡Logro desbloqueado!`);
  updateAchievements();
}

// Logros - Actualizar
function updateAchievements() {
  const elem = document.getElementById("achievementsList");
  if (!elem) return;

  const names = {
    visitor: "Visitante",
    voter: "Votante",
    quizMaster: "Quiz Master",
    gamer: "Jugador",
  };
  elem.innerHTML = Object.keys(achievements)
    .map(
      (k) =>
        `<span class="achievement-badge ${achievements[k] ? "unlocked" : ""}">${
          achievements[k] ? "🏆" : "🔒"
        } ${names[k]}</span>`
    )
    .join("");
}

/* Propósito: Gamificación con sistema de logros
    • unlockAchievement(): Desbloquea un logro si no está ya desbloqueado 
    • updateAchievements(): Actualiza el display visual de badges 
    • Muestra candado 🔒 si bloqueado, trofeo 🏆 si desbloqueado  */

// BLOQUE 19: BÚSQUEDA
function performSearch(query) {
  const q = query.toLowerCase().trim();

  if (!q) {
    showNotification("⚠️ Escribe algo para buscar");
    return;
  }

  // Mapa de términos de búsqueda a secciones
  const searchMap = {
    quiz: "#quiz",
    trivia: "#quiz",
    preguntas: "#quiz",
    juego: "#juego",
    game: "#juego",
    biff: "#juego",
    galeria: "#galeria",
    fotos: "#galeria",
    imagenes: "#galeria",
    gallery: "#galeria",
    peliculas: "#trilogia",
    movies: "#trilogia",
    trilogia: "#trilogia",
    actores: "#actores",
    actors: "#actores",
    elenco: "#actores",
    personajes: "#personajes",
    characters: "#personajes",
    marty: "#personajes",
    doc: "#personajes",
    brown: "#personajes",
    lorraine: "#personajes",
    george: "#personajes",
    delorean: "#lorean",
    coche: "#lorean",
    auto: "#lorean",
    maquina: "#lorean",
    tiempo: "#lorean",
    calculadora: "#calculadora",
    viajes: "#calculadora",
    fecha: "#calculadora",
    estadisticas: "#estadisticas",
    stats: "#estadisticas",
    numeros: "#estadisticas",
    curiosidades: "#trivia",
    datos: "#trivia",
    facts: "#trivia",
  };

  // Buscar coincidencias
  let found = false;
  for (const [keyword, section] of Object.entries(searchMap)) {
    if (q.includes(keyword)) {
      const target = document.querySelector(section);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        showNotification(`✅ Mostrando: ${keyword}`);
        found = true;
        break;
      }
    }
  }

  // Si no se encuentra, buscar en el contenido del texto
  if (!found) {
    const mainContent = document.querySelector(".main-content");
    if (mainContent) {
      const allText = mainContent.innerText.toLowerCase();
      if (allText.includes(q)) {
        // Buscar el primer elemento que contenga el texto
        const elements = mainContent.querySelectorAll("h2, h3, p, div");
        for (const el of elements) {
          if (el.innerText.toLowerCase().includes(q)) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            el.style.background = "#ffd700";
            el.style.transition = "background 0.3s";
            setTimeout(() => {
              el.style.background = "";
            }, 2000);
            showNotification(`✅ Encontrado: "${query}"`);
            found = true;
            break;
          }
        }
      }
    }
  }

  if (!found) {
    showNotification(`❌ No se encontró: "${query}"`);
  }
}

/* Propósito: Motor de búsqueda interno
    • Mapea palabras clave a secciones de la página 
    • Navega suavemente a la sección encontrada 
    • Si no coincide con keywords, busca en todo el contenido de texto 
    • Resalta temporalmente el texto encontrado  */

// BLOQUE 20: EVENT LISTENERS
document.addEventListener("DOMContentLoaded", () => {
  // Búsqueda mejorada
  const searchBox = document.getElementById("searchBox");
  if (searchBox) {
    // Buscar al presionar Enter
    searchBox.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        performSearch(this.value);
        this.value = "";
      }
    });

    // Buscar al hacer clic en el icono
    const searchIcon = document.querySelector(".search-icon");
    if (searchIcon) {
      searchIcon.style.cursor = "pointer";
      searchIcon.addEventListener("click", function () {
        performSearch(searchBox.value);
        searchBox.value = "";
      });
    }
  }

  // Navegación suave
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      const t = document.querySelector(this.getAttribute("href"));
      if (t) t.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Cerrar modal al hacer clic fuera
  window.onclick = function (e) {
    const modal = document.getElementById("movieModal");
    if (e.target == modal) {
      closeModal();
    }
  };

  // Fecha de modificación
  const lastMod = document.getElementById("lastModified");
  if (lastMod) {
    lastMod.textContent = new Date().toLocaleString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
});

// Iniciar aplicación cuando carga la página
window.addEventListener("load", loadData);

/* Propósito: Configuración de interacciones del usuario
    • Ejecuta código cuando el DOM está listo 
    • Configura búsqueda con Enter o clic 
    • Navegación suave para enlaces ancla  (anchor links) son hipervínculos que apuntan a una sección específica dentro de la misma página web, en lugar de llevar a otra página o sitio.
    • Cierra modal al hacer clic fuera de él 
    • Muestra fecha/hora actual como "última modificación" 
    • Inicia la carga de datos cuando la ventana termina de cargar  */
