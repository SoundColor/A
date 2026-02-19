const topWindowsData = [
  {
    title: "1. Construcción",
    summary: "Iniciado en 1909 por Harland and Wolff, Belfast.",
    detail:
      "El Titanic fue construido junto a su gemelo Olympic, con miles de obreros y nuevas técnicas de ingeniería naval para su época."
  },
  {
    title: "2. Botadura",
    summary: "Botado al agua el 31 de mayo de 1911.",
    detail:
      "La botadura fue un evento multitudinario en Belfast y marcó el paso de obra estructural al equipamiento interior del buque."
  },
  {
    title: "3. Dimensiones",
    summary: "269 m de eslora y más de 46 mil toneladas.",
    detail:
      "Sus dimensiones y tecnología lo convirtieron en uno de los mayores y más avanzados transatlánticos de comienzos del siglo XX."
  },
  {
    title: "4. Lujo",
    summary: "Gimnasio, piscina, restaurantes y salones.",
    detail:
      "La primera clase incluía una oferta de lujo poco común: escalinata monumental, comedor de alta gama y cabinas refinadas."
  },
  {
    title: "5. Salida",
    summary: "Partió de Southampton el 10 de abril de 1912.",
    detail:
      "Durante el viaje inaugural, también realizó escalas en Cherburgo (Francia) y Queenstown/Cobh (Irlanda)."
  },
  {
    title: "6. Pasajeros",
    summary: "Más de 2.200 personas a bordo.",
    detail:
      "Viajaban personas de distintos estratos sociales: magnates, familias inmigrantes, comerciantes y una gran tripulación."
  },
  {
    title: "7. Iceberg",
    summary: "Choque la noche del 14 de abril de 1912.",
    detail:
      "Las condiciones de visibilidad y la velocidad del buque influyeron en la colisión con un iceberg en el Atlántico Norte."
  },
  {
    title: "8. Hundimiento",
    summary: "Se hundió en la madrugada del 15 de abril.",
    detail:
      "Tras el impacto, el agua entró por varios compartimentos. El diseño no pudo compensar el daño progresivo."
  },
  {
    title: "9. Rescate",
    summary: "El RMS Carpathia rescató supervivientes.",
    detail:
      "La respuesta del Carpathia fue clave para salvar a los ocupantes de los botes salvavidas en una noche extrema."
  },
  {
    title: "10. Legado",
    summary: "Cambió la normativa marítima internacional.",
    detail:
      "El desastre impulsó normas sobre radio 24 horas, simulacros, botes suficientes y mejores protocolos de seguridad marítima."
  }
];

const timelineEvents = [
  { date: "1909", title: "Inicio de construcción", detail: "Comienza la construcción del Titanic en Belfast.", category: "build" },
  { date: "1911", title: "Botadura", detail: "El casco toca el agua por primera vez.", category: "build" },
  { date: "10 Abr 1912", title: "Salida", detail: "Sale de Southampton rumbo a Nueva York.", category: "voyage" },
  { date: "14 Abr 1912", title: "Avisos de hielo", detail: "Se reciben varias advertencias de icebergs.", category: "voyage" },
  { date: "23:40", title: "Impacto", detail: "Colisión con iceberg en el Atlántico Norte.", category: "disaster" },
  { date: "02:20", title: "Hundimiento", detail: "El barco desaparece bajo el mar.", category: "disaster" },
  { date: "15 Abr 1912", title: "Rescate", detail: "El Carpathia recoge a los supervivientes.", category: "disaster" },
  { date: "1914", title: "SOLAS", detail: "Se fortalecen normas internacionales de seguridad marítima.", category: "legacy" }
];

const people = [
  { name: "Edward J. Smith", role: "Capitán", info: "Comandó el viaje inaugural del Titanic." },
  { name: "Thomas Andrews", role: "Diseñador", info: "Jefe de diseño de Harland and Wolff." },
  { name: "Molly Brown", role: "Superviviente", info: "Reconocida por su liderazgo tras el desastre." },
  { name: "Harold Bride", role: "Operador de radio", info: "Ayudó a emitir mensajes de socorro." }
];

const topWindows = document.getElementById("topWindows");
const timeline = document.getElementById("timeline");
const timelineFilter = document.getElementById("timelineFilter");
const cards = document.getElementById("cards");
const toggleTheme = document.getElementById("toggleTheme");
const modal = document.getElementById("infoModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

function renderTopWindows() {
  topWindows.innerHTML = "";
  topWindowsData.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "window";
    article.tabIndex = 0;
    article.setAttribute("role", "button");
    article.setAttribute("aria-label", `Abrir detalle ${item.title}`);
    article.innerHTML = `<h4>${item.title}</h4><p>${item.summary}</p>`;

    const open = () => {
      modalTitle.textContent = item.title;
      modalBody.textContent = item.detail;
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    };

    article.addEventListener("click", open);
    article.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });

    if (index < 10) {
      topWindows.appendChild(article);
    }
  });
}

function renderTimeline(filter = "all") {
  timeline.innerHTML = "";
  timelineEvents
    .filter((event) => filter === "all" || event.category === filter)
    .forEach((event) => {
      const item = document.createElement("article");
      item.className = "timeline-item";
      item.innerHTML = `<small>${event.date}</small><h4>${event.title}</h4><p>${event.detail}</p>`;
      timeline.appendChild(item);
    });
}

function renderCards() {
  cards.innerHTML = "";
  people.forEach((person) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h4>${person.name}</h4><strong>${person.role}</strong><p>${person.info}</p>`;
    cards.appendChild(card);
  });
}

function setupTheme() {
  const savedTheme = localStorage.getItem("titanic-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light");
  }

  toggleTheme.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light");
    localStorage.setItem("titanic-theme", isLight ? "light" : "dark");
  });
}

function setupModal() {
  const close = () => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  };

  closeModal.addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      close();
    }
  });
}

timelineFilter.addEventListener("change", (event) => {
  renderTimeline(event.target.value);
});

renderTopWindows();
renderTimeline();
renderCards();
setupTheme();
setupModal();
