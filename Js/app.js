document.addEventListener("DOMContentLoaded", () => {
  // Base de datos simulada de puestos
  const puestosData = [
    {
      id: "puesto-1",
      nombre: "La Sazón Norteña",
      zona: "Zona Norte",
      plato: "Seco de cabrito con frijoles y yuca",
      precio: 24,
      disponible: true,
      esperaMin: 5,
      actualizado: "12:40 p. m.",
      etiquetas: ["Tradicional", "Sin lactosa"],
      nota: "Porción completa acompañada de zarza criolla."
    },
    {
      id: "puesto-2",
      nombre: "Brasas del Centro",
      zona: "Zona Centro",
      plato: "Anticuchos de corazón con papa dorada",
      precio: 20,
      disponible: true,
      esperaMin: 11,
      actualizado: "12:38 p. m.",
      etiquetas: ["Parrilla", "Sin gluten"],
      nota: "Incluye choclo desgranado y ají de la casa."
    },
    {
      id: "puesto-3",
      nombre: "El Rincón Marino",
      zona: "Zona Sur",
      plato: "Ceviche clásico de pescado del día",
      precio: 26,
      disponible: false,
      esperaMin: 0,
      actualizado: "12:35 p. m.",
      etiquetas: ["Fresco", "Sin gluten"],
      nota: "Lote de la mañana agotado; reposición a las 2:30 p. m."
    },
    {
      id: "puesto-4",
      nombre: "Sabores Andinos",
      zona: "Zona Norte",
      plato: "Pachamanca a la olla tres sabores",
      precio: 28,
      disponible: true,
      esperaMin: 16,
      actualizado: "12:42 p. m.",
      etiquetas: ["Artesanal", "Porción grande"],
      nota: "Cocción lenta en olla de barro con hierbas aromáticas."
    },
    {
      id: "puesto-5",
      nombre: "Criollo al Paso",
      zona: "Zona Centro",
      plato: "Ají de gallina tradicional con arroz",
      precio: 19,
      disponible: true,
      esperaMin: 4,
      actualizado: "12:45 p. m.",
      etiquetas: ["Servicio rápido"],
      nota: "Listo para servir en menos de 5 minutos."
    },
    {
      id: "puesto-6",
      nombre: "Huerta Verde",
      zona: "Zona Sur",
      plato: "Quinoto cremoso con champiñones andinos",
      precio: 22,
      disponible: true,
      esperaMin: 7,
      actualizado: "12:41 p. m.",
      etiquetas: ["Vegetariano", "Sin gluten"],
      nota: "Elaborado con quinua orgánica y setas frescas."
    },
    {
      id: "puesto-7",
      nombre: "Dulces de Antaño",
      zona: "Zona Sur",
      plato: "Picarones con miel de chancaca y hoja de higo",
      precio: 12,
      disponible: false,
      esperaMin: 0,
      actualizado: "12:30 p. m.",
      etiquetas: ["Postre", "Vegano"],
      nota: "Próxima tanda disponible a partir de las 3:00 p. m."
    }
  ];

  // Base de datos simulada de eventos del programa
  const eventosData = [
    {
      id: "ev-1",
      hora: "1:00 p. m. – 1:45 p. m.",
      titulo: "Cocina en vivo: Técnicas de ceviche norteño",
      zona: "Zona Norte",
      lugar: "Escenario Gastronómico Norte",
      ponente: "Chef Mariana Delgado"
    },
    {
      id: "ev-2",
      hora: "2:30 p. m. – 3:15 p. m.",
      titulo: "Cata guiada de cafés de origen y repostería criolla",
      zona: "Zona Centro",
      lugar: "Pabellón Central",
      ponente: "Barista Carlos Mendoza"
    },
    {
      id: "ev-3",
      hora: "4:00 p. m. – 5:00 p. m.",
      titulo: "Música criolla en vivo y maridaje artesanal",
      zona: "Zona Sur",
      lugar: "Anfiteatro Sur",
      ponente: "Agrupación Raíces"
    },
    {
      id: "ev-4",
      hora: "5:30 p. m. – 6:15 p. m.",
      titulo: "Taller abierto: Secretos de la parrilla y brasas",
      zona: "Zona Centro",
      lugar: "Patio de Brasas",
      ponente: "Maestro Parrillero Jorge Rivas"
    },
    {
      id: "ev-5",
      hora: "6:30 p. m. – 7:15 p. m.",
      titulo: "Cocina sostenible: Insumos andinos de temporada",
      zona: "Zona Norte",
      lugar: "Aula Abierta Norte",
      ponente: "Chef Mateo Salazar"
    }
  ];

  // Claves de almacenamiento persistente
  const KEYS = {
    FAVORITOS: "feria_conecta_favs_v2",
    AGENDA: "feria_conecta_agenda_v2",
    TURNOS: "feria_conecta_turnos_v2"
  };

  // Estado global de la plataforma
  let favoritosIds = leerStorage(KEYS.FAVORITOS, []);
  let agendaIds = leerStorage(KEYS.AGENDA, []);
  let turnosActivos = leerStorage(KEYS.TURNOS, []);
  let comparadorIds = [];
  let detallesAbiertos = new Set();
  let puestoModalActual = null;

  // Referencias del DOM
  const screens = {
    inicio: document.getElementById("pantalla-inicio"),
    puestos: document.getElementById("pantalla-puestos"),
    programa: document.getElementById("pantalla-programa"),
    favoritos: document.getElementById("pantalla-favoritos")
  };

  const navLinks = document.querySelectorAll(".nav-link");
  const navFavBadge = document.getElementById("nav-fav-badge");
  const estadoGlobal = document.getElementById("estado-global");

  // Inicio
  const metricaDisponibles = document.getElementById("metrica-disponibles");
  const metricaEspera = document.getElementById("metrica-espera");
  const metricaTurnos = document.getElementById("metrica-turnos");
  const metricaFavoritos = document.getElementById("metrica-favoritos");
  const btnSimularActualizacion = document.getElementById("btn-simular-actualizacion");
  const bannerTurnoActivo = document.getElementById("banner-turno-activo");

  // Puestos
  const busquedaPuestos = document.getElementById("busqueda-puestos");
  const filtroZona = document.getElementById("filtro-zona");
  const ordenPuestos = document.getElementById("orden-puestos");
  const filtroDisponibilidad = document.getElementById("filtro-disponibilidad");
  const gridPuestos = document.getElementById("grid-puestos");
  const contadorPuestos = document.getElementById("contador-puestos");
  const vacioPuestos = document.getElementById("vacio-puestos");
  const btnRestablecerPuestos = document.getElementById("btn-restablecer-puestos");
  const btnSimularPuestos = document.getElementById("btn-simular-puestos");
  const btnRecomendar = document.getElementById("btn-recomendar");
  const panelRecomendacion = document.getElementById("panel-recomendacion");
  const barraComparador = document.getElementById("barra-comparador");

  // Programa
  const busquedaEventos = document.getElementById("busqueda-eventos");
  const filtroZonaPrograma = document.getElementById("filtro-zona-programa");
  const filtroSoloAgendados = document.getElementById("filtro-solo-agendados");
  const countAgendados = document.getElementById("count-agendados");
  const agendaEventos = document.getElementById("agenda-eventos");
  const contadorEventos = document.getElementById("contador-eventos");
  const vacioEventos = document.getElementById("vacio-eventos");
  const btnRestablecerEventos = document.getElementById("btn-restablecer-eventos");

  // Favoritos
  const resumenRutaBox = document.getElementById("resumen-ruta-box");
  const rutaTotalPuestos = document.getElementById("ruta-total-puestos");
  const rutaTotalEspera = document.getElementById("ruta-total-espera");
  const rutaTotalPrecio = document.getElementById("ruta-total-precio");
  const rutaZonas = document.getElementById("ruta-zonas");
  const seccionTurnosFavoritos = document.getElementById("seccion-turnos-favoritos");
  const gridFavoritos = document.getElementById("grid-favoritos");
  const vacioFavoritos = document.getElementById("vacio-favoritos");
  const btnVaciarFavoritos = document.getElementById("btn-vaciar-favoritos");

  // Modal de turno
  const modalTurno = document.getElementById("modal-turno");
  const formTurno = document.getElementById("form-turno");
  const modalPuestoInfo = document.getElementById("modal-puesto-info");
  const inputVisitante = document.getElementById("input-visitante");
  const errorVisitante = document.getElementById("error-visitante");
  const selectPorciones = document.getElementById("select-porciones");
  const btnCerrarModal = document.getElementById("btn-cerrar-modal");
  const btnCancelarTurno = document.getElementById("btn-cancelar-turno");

  function leerStorage(clave, fallback) {
    try {
      const raw = localStorage.getItem(clave);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function escribirStorage(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
      // Silencioso en entornos sin almacenamiento
    }
  }

  function anunciar(mensaje) {
    estadoGlobal.textContent = mensaje;
  }

  function formatearHoraActual() {
    const ahora = new Date();
    return ahora.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
  }

  // Navegación entre pantallas
  function cambiarPantalla(nombre) {
    const destino = screens[nombre] ? nombre : "inicio";

    Object.entries(screens).forEach(([clave, seccion]) => {
      const activa = clave === destino;
      seccion.hidden = !activa;
      seccion.classList.toggle("active", activa);
    });

    navLinks.forEach((link) => {
      const actual = link.dataset.nav === destino;
      link.classList.toggle("active", actual);
      if (actual) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (history.replaceState) {
      history.replaceState(null, "", `#${destino}`);
    }
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-nav], [data-go]");
    if (trigger) {
      event.preventDefault();
      cambiarPantalla(trigger.dataset.nav || trigger.dataset.go);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Simulación de actualización en tiempo real de tiempos y stock
  function simularActualizacionEnVivo() {
    const hora = formatearHoraActual();

    puestosData.forEach((puesto) => {
      if (puesto.disponible) {
        const delta = Math.floor(Math.random() * 5) - 2; // -2 a +2 min
        puesto.esperaMin = Math.max(2, puesto.esperaMin + delta);
        puesto.actualizado = hora;
      }
    });

    actualizarTodo();
    anunciar(`Tiempos de espera actualizados a las ${hora}.`);
  }

  btnSimularActualizacion.addEventListener("click", simularActualizacionEnVivo);
  btnSimularPuestos.addEventListener("click", simularActualizacionEnVivo);

  // Filtrado y ordenamiento de puestos
  function obtenerPuestosFiltrados() {
    const texto = busquedaPuestos.value.trim().toLowerCase();
    const zona = filtroZona.value;
    const soloDisp = filtroDisponibilidad.checked;
    const orden = ordenPuestos.value;

    const filtrados = puestosData.filter((p) => {
      const okZona = zona === "todas" || p.zona === zona;
      const okDisp = !soloDisp || p.disponible;
      const okTexto =
        !texto ||
        p.nombre.toLowerCase().includes(texto) ||
        p.plato.toLowerCase().includes(texto) ||
        p.etiquetas.some((et) => et.toLowerCase().includes(texto));
      return okZona && okDisp && okTexto;
    });

    return filtrados.sort((a, b) => {
      if (orden === "precio-asc") return a.precio - b.precio;
      if (orden === "nombre-asc") return a.nombre.localeCompare(b.nombre);
      // Por defecto: menor espera (los agotados van al final)
      if (a.disponible !== b.disponible) return a.disponible ? -1 : 1;
      return a.esperaMin - b.esperaMin;
    });
  }

  function construirTarjetaPuesto(puesto, contexto) {
    const esFav = favoritosIds.includes(puesto.id);
    const enComparador = comparadorIds.includes(puesto.id);
    const tieneTurno = turnosActivos.some((t) => t.puestoId === puesto.id);
    const claveDetalle = `${contexto}-${puesto.id}`;
    const abierto = detallesAbiertos.has(claveDetalle);
    const idDetalle = `det-${claveDetalle}`;

    const card = document.createElement("article");
    card.className = "menu-card";
    card.id = `card-${claveDetalle}`;
    card.setAttribute("tabindex", "-1");

    const estadoTexto = puesto.disponible ? "Disponible" : "Agotado";
    const estadoClase = puesto.disponible ? "is-available" : "is-soldout";
    const esperaTexto = puesto.disponible
      ? `${puesto.esperaMin} min de espera`
      : "Sin fila (plato agotado)";

    const etiquetasHtml = puesto.etiquetas
      .map((et) => `<span class="diet-tag">${et}</span>`)
      .join("");

    card.innerHTML = `
      <div>
        <div class="menu-card-top">
          <span class="zone-pill">${puesto.zona}</span>
          <span class="availability-pill ${estadoClase}">${estadoTexto}</span>
        </div>

        <h3>${puesto.nombre}</h3>
        <p class="menu-dish">${puesto.plato}</p>
        <p class="menu-meta"><strong>Espera:</strong> ${esperaTexto} · <strong>S/ ${puesto.precio.toFixed(2)}</strong></p>

        <div class="tags-row">${etiquetasHtml}</div>

        ${esFav ? '<p class="saved-tag">Guardado en tu ruta</p>' : ""}
        ${tieneTurno ? '<p class="saved-tag">Turno de recojo reservado</p>' : ""}
      </div>

      <!-- Revelación progresiva -->
      <div id="${idDetalle}" class="menu-details" ${abierto ? "" : "hidden"}>
        <p><strong>Descripción:</strong> ${puesto.nota}</p>
        <p><strong>Última actualización:</strong> ${puesto.actualizado}</p>
      </div>

      <div class="card-actions">
        <button
          type="button"
          class="btn btn-tertiary btn-toggle-detalle"
          data-key="${claveDetalle}"
          aria-expanded="${abierto}"
          aria-controls="${idDetalle}">
          ${abierto ? "Ocultar detalles" : "Ver detalles"}
        </button>

        <button
          type="button"
          class="btn btn-secondary btn-toggle-fav"
          data-id="${puesto.id}"
          aria-pressed="${esFav}">
          ${esFav ? "Quitar favorito" : "Guardar"}
        </button>

        ${
          contexto === "puestos"
            ? `<button
                type="button"
                class="btn btn-tertiary btn-toggle-comparar"
                data-id="${puesto.id}"
                aria-pressed="${enComparador}">
                ${enComparador ? "Comparando ✓" : "Comparar"}
              </button>`
            : ""
        }

        <button
          type="button"
          class="btn btn-primary btn-reservar-turno"
          data-id="${puesto.id}"
          ${!puesto.disponible ? "disabled" : ""}>
          ${puesto.disponible ? "Reservar turno" : "Agotado"}
        </button>
      </div>
    `;

    return card;
  }

  function renderizarPuestos() {
    const filtrados = obtenerPuestosFiltrados();
    gridPuestos.innerHTML = "";

    contadorPuestos.textContent =
      filtrados.length === 1 ? "1 puesto encontrado" : `${filtrados.length} puestos encontrados`;

    if (filtrados.length === 0) {
      vacioPuestos.hidden = false;
      return;
    }

    vacioPuestos.hidden = true;
    filtrados.forEach((p) => {
      gridPuestos.appendChild(construirTarjetaPuesto(p, "puestos"));
    });
  }

  function renderizarComparador() {
    if (comparadorIds.length === 0) {
      barraComparador.hidden = true;
      barraComparador.innerHTML = "";
      return;
    }

    const seleccionados = puestosData.filter((p) => comparadorIds.includes(p.id));
    barraComparador.hidden = false;

    const colsHtml = seleccionados
      .map(
        (p) => `
        <div class="compare-col">
          <div class="menu-card-top">
            <span class="zone-pill">${p.zona}</span>
            <span class="availability-pill ${p.disponible ? "is-available" : "is-soldout"}">
              ${p.disponible ? "Disponible" : "Agotado"}
            </span>
          </div>
          <h3>${p.nombre}</h3>
          <p class="menu-dish">${p.plato}</p>
          <p class="menu-meta"><strong>Espera:</strong> ${p.disponible ? `${p.esperaMin} min` : "N/A"}</p>
          <p class="menu-meta"><strong>Precio:</strong> S/ ${p.precio.toFixed(2)}</p>
        </div>
      `
      )
      .join("");

    barraComparador.innerHTML = `
      <div class="rec-header">
        <div>
          <span class="rec-badge">Comparador rápido (${seleccionados.length}/2)</span>
          <p class="menu-meta">Selecciona hasta 2 puestos para contrastar espera, precio y zona.</p>
        </div>
        <button type="button" id="btn-cerrar-comparador" class="btn btn-secondary btn-sm">
          Limpiar comparación
        </button>
      </div>
      <div class="compare-grid">${colsHtml}</div>
    `;
  }

  function renderizarPrograma() {
    const texto = busquedaEventos.value.trim().toLowerCase();
    const zona = filtroZonaPrograma.value;
    const soloAgendados = filtroSoloAgendados.checked;

    countAgendados.textContent = String(agendaIds.length);

    const filtrados = eventosData.filter((ev) => {
      const okZona = zona === "todas" || ev.zona === zona;
      const okAgendado = !soloAgendados || agendaIds.includes(ev.id);
      const okTexto =
        !texto ||
        ev.titulo.toLowerCase().includes(texto) ||
        ev.ponente.toLowerCase().includes(texto) ||
        ev.lugar.toLowerCase().includes(texto);
      return okZona && okAgendado && okTexto;
    });

    agendaEventos.innerHTML = "";
    contadorEventos.textContent =
      filtrados.length === 1 ? "1 actividad" : `${filtrados.length} actividades`;

    if (filtrados.length === 0) {
      vacioEventos.hidden = false;
      return;
    }

    vacioEventos.hidden = true;
    filtrados.forEach((ev) => {
      const agendado = agendaIds.includes(ev.id);
      const item = document.createElement("article");
      item.className = "agenda-item";
      item.innerHTML = `
        <div class="agenda-time-block">${ev.hora}</div>
        <div>
          <h3>${ev.titulo}</h3>
          <p class="agenda-desc">${ev.lugar} · ${ev.ponente}</p>
        </div>
        <div class="agenda-controls">
          <span class="zone-pill">${ev.zona}</span>
          <button
            type="button"
            class="btn btn-secondary btn-toggle-agenda"
            data-id="${ev.id}"
            aria-pressed="${agendado}">
            ${agendado ? "En mi agenda ✓" : "Agendar"}
          </button>
        </div>
      `;
      agendaEventos.appendChild(item);
    });
  }

  function renderizarFavoritosYTurnos() {
    const guardados = puestosData.filter((p) => favoritosIds.includes(p.id));
    gridFavoritos.innerHTML = "";

    // Resumen de ruta
    if (guardados.length > 0) {
      resumenRutaBox.hidden = false;
      const esperaTotal = guardados.reduce((acc, p) => acc + (p.disponible ? p.esperaMin : 0), 0);
      const precioTotal = guardados.reduce((acc, p) => acc + p.precio, 0);
      const zonasUnicas = [...new Set(guardados.map((p) => p.zona))];

      rutaTotalPuestos.textContent = String(guardados.length);
      rutaTotalEspera.textContent = `${esperaTotal} min`;
      rutaTotalPrecio.textContent = `S/ ${precioTotal.toFixed(2)}`;
      rutaZonas.textContent = zonasUnicas.join(", ");
    } else {
      resumenRutaBox.hidden = true;
    }

    // Turnos activos en Favoritos y en Inicio
    if (turnosActivos.length > 0) {
      const ultimoTurno = turnosActivos[turnosActivos.length - 1];
      bannerTurnoActivo.hidden = false;
      bannerTurnoActivo.innerHTML = `
        <div>
          <span class="rec-badge">Turno de recojo activo · Código #${ultimoTurno.codigo}</span>
          <h3>${ultimoTurno.puestoNombre} (${ultimoTurno.porciones} porción/es)</h3>
          <p class="menu-meta">A nombre de <strong>${ultimoTurno.visitante}</strong> · ${ultimoTurno.zona} · Listo en aprox. ${ultimoTurno.esperaMin} min.</p>
        </div>
        <button type="button" class="btn btn-secondary" data-go="favoritos">Gestionar turnos (${turnosActivos.length})</button>
      `;

      seccionTurnosFavoritos.hidden = false;
      seccionTurnosFavoritos.innerHTML = turnosActivos
        .map(
          (t) => `
          <article class="active-ticket-banner">
            <div>
              <span class="rec-badge">Turno #${t.codigo}</span>
              <h3>${t.puestoNombre} — ${t.plato}</h3>
              <p class="menu-meta">Visitante: <strong>${t.visitante}</strong> · Cantidad: ${t.porciones} · Zona: ${t.zona}</p>
            </div>
            <button type="button" class="btn btn-secondary btn-cancelar-ticket" data-codigo="${t.codigo}">
              Cancelar turno
            </button>
          </article>
        `
        )
        .join("");
    } else {
      bannerTurnoActivo.hidden = true;
      seccionTurnosFavoritos.hidden = true;
    }

    if (guardados.length === 0) {
      vacioFavoritos.hidden = false;
      btnVaciarFavoritos.hidden = true;
      return;
    }

    vacioFavoritos.hidden = true;
    btnVaciarFavoritos.hidden = false;
    guardados.forEach((p) => {
      gridFavoritos.appendChild(construirTarjetaPuesto(p, "favoritos"));
    });
  }

  function actualizarMetricasInicio() {
    const disponibles = puestosData.filter((p) => p.disponible);
    const menor = disponibles.length ? Math.min(...disponibles.map((p) => p.esperaMin)) : 0;

    metricaDisponibles.textContent = `${disponibles.length} de ${puestosData.length}`;
    metricaEspera.textContent = disponibles.length ? `${menor} min` : "Sin disponibilidad";
    metricaTurnos.textContent = String(turnosActivos.length);
    metricaFavoritos.textContent = String(favoritosIds.length);
    navFavBadge.textContent = String(favoritosIds.length);
  }

  function actualizarTodo() {
    actualizarMetricasInicio();
    renderizarPuestos();
    renderizarComparador();
    renderizarPrograma();
    renderizarFavoritosYTurnos();
  }

  // Recomendación inteligente con control del usuario
  function generarRecomendacion() {
    const elegibles = obtenerPuestosFiltrados().filter((p) => p.disponible);
    panelRecomendacion.hidden = false;

    if (elegibles.length === 0) {
      panelRecomendacion.innerHTML = `
        <div class="rec-header">
          <span class="rec-badge">Sin recomendación disponible</span>
        </div>
        <p>No hay puestos con platos disponibles que coincidan con tus filtros actuales.</p>
        <div class="rec-actions">
          <button type="button" id="btn-rec-limpiar" class="btn btn-secondary">Limpiar filtros</button>
          <button type="button" id="btn-rec-descartar" class="btn btn-tertiary">Descartar</button>
        </div>
      `;
      return;
    }

    const optimo = [...elegibles].sort((a, b) => a.esperaMin - b.esperaMin)[0];
    const motivoZona =
      filtroZona.value === "todas"
        ? `Está disponible en ${optimo.zona}`
        : "Está en la zona seleccionada";

    panelRecomendacion.innerHTML = `
      <div class="rec-header">
        <span class="rec-badge">Recomendación con menor espera</span>
        <span class="availability-pill is-available">Disponible</span>
      </div>
      <h3>${optimo.nombre} — ${optimo.plato}</h3>
      <p>
        <strong>Motivo:</strong> ${motivoZona} y tiene <strong>${optimo.esperaMin} min de espera</strong> (precio referencial S/ ${optimo.precio.toFixed(2)}).
      </p>
      <div class="rec-actions">
        <button type="button" id="btn-rec-ver" class="btn btn-primary" data-id="${optimo.id}">
          Ver puesto
        </button>
        <button type="button" id="btn-rec-descartar" class="btn btn-secondary">
          Descartar
        </button>
      </div>
    `;
  }

  // Eventos de filtros en Puestos
  busquedaPuestos.addEventListener("input", renderizarPuestos);
  filtroZona.addEventListener("change", () => {
    renderizarPuestos();
    if (!panelRecomendacion.hidden) generarRecomendacion();
  });
  ordenPuestos.addEventListener("change", renderizarPuestos);
  filtroDisponibilidad.addEventListener("change", () => {
    renderizarPuestos();
    if (!panelRecomendacion.hidden) generarRecomendacion();
  });

  btnRestablecerPuestos.addEventListener("click", () => {
    busquedaPuestos.value = "";
    filtroZona.value = "todas";
    ordenPuestos.value = "espera-asc";
    filtroDisponibilidad.checked = false;
    renderizarPuestos();
    anunciar("Filtros y búsqueda restablecidos.");
  });

  btnRecomendar.addEventListener("click", generarRecomendacion);

  panelRecomendacion.addEventListener("click", (event) => {
    if (event.target.id === "btn-rec-descartar") {
      panelRecomendacion.hidden = true;
      btnRecomendar.focus();
      return;
    }

    if (event.target.id === "btn-rec-limpiar") {
      busquedaPuestos.value = "";
      filtroZona.value = "todas";
      filtroDisponibilidad.checked = false;
      panelRecomendacion.hidden = true;
      renderizarPuestos();
      anunciar("Filtros limpiados.");
      return;
    }

    if (event.target.id === "btn-rec-ver") {
      const id = event.target.dataset.id;
      detallesAbiertos.add(`puestos-${id}`);
      renderizarPuestos();

      const card = document.getElementById(`card-puestos-${id}`);
      if (card) {
        document.querySelectorAll(".menu-card").forEach((c) => c.classList.remove("is-highlighted"));
        card.classList.add("is-highlighted");
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.focus();
      }
    }
  });

  // Eventos de Programa
  busquedaEventos.addEventListener("input", renderizarPrograma);
  filtroZonaPrograma.addEventListener("change", renderizarPrograma);
  filtroSoloAgendados.addEventListener("change", renderizarPrograma);

  btnRestablecerEventos.addEventListener("click", () => {
    busquedaEventos.value = "";
    filtroZonaPrograma.value = "todas";
    filtroSoloAgendados.checked = false;
    renderizarPrograma();
    anunciar("Filtros de programa restablecidos.");
  });

  // Vaciar favoritos
  btnVaciarFavoritos.addEventListener("click", () => {
    favoritosIds = [];
    escribirStorage(KEYS.FAVORITOS, favoritosIds);
    actualizarTodo();
    anunciar("Se vació tu lista de puestos favoritos.");
  });

  // Delegación global de interacciones en tarjetas y agenda
  document.addEventListener("click", (event) => {
    // Detalles
    const btnDetalle = event.target.closest(".btn-toggle-detalle");
    if (btnDetalle) {
      const key = btnDetalle.dataset.key;
      if (detallesAbiertos.has(key)) {
        detallesAbiertos.delete(key);
      } else {
        detallesAbiertos.add(key);
      }
      renderizarPuestos();
      renderizarFavoritosYTurnos();
      return;
    }

    // Favoritos
    const btnFav = event.target.closest(".btn-toggle-fav");
    if (btnFav) {
      const id = btnFav.dataset.id;
      const puesto = puestosData.find((p) => p.id === id);
      if (!puesto) return;

      if (favoritosIds.includes(id)) {
        favoritosIds = favoritosIds.filter((item) => item !== id);
        anunciar(`Se quitó «${puesto.nombre}» de tus favoritos.`);
      } else {
        favoritosIds.push(id);
        anunciar(`«${puesto.nombre}» guardado en tu ruta.`);
      }

      escribirStorage(KEYS.FAVORITOS, favoritosIds);
      actualizarTodo();
      return;
    }

    // Comparador
    const btnComp = event.target.closest(".btn-toggle-comparar");
    if (btnComp) {
      const id = btnComp.dataset.id;
      if (comparadorIds.includes(id)) {
        comparadorIds = comparadorIds.filter((item) => item !== id);
      } else {
        if (comparadorIds.length >= 2) {
          comparadorIds.shift();
        }
        comparadorIds.push(id);
      }
      renderizarPuestos();
      renderizarComparador();
      return;
    }

    if (event.target.id === "btn-cerrar-comparador") {
      comparadorIds = [];
      renderizarPuestos();
      renderizarComparador();
      return;
    }

    // Agendar evento en Programa
    const btnAgenda = event.target.closest(".btn-toggle-agenda");
    if (btnAgenda) {
      const id = btnAgenda.dataset.id;
      const ev = eventosData.find((item) => item.id === id);
      if (!ev) return;

      if (agendaIds.includes(id)) {
        agendaIds = agendaIds.filter((item) => item !== id);
        anunciar(`Actividad «${ev.titulo}» retirada de tu agenda.`);
      } else {
        agendaIds.push(id);
        anunciar(`Actividad «${ev.titulo}» añadida a tu agenda.`);
      }

      escribirStorage(KEYS.AGENDA, agendaIds);
      renderizarPrograma();
      return;
    }

    // Abrir modal de turno
    const btnTurno = event.target.closest(".btn-reservar-turno");
    if (btnTurno) {
      const id = btnTurno.dataset.id;
      const puesto = puestosData.find((p) => p.id === id);
      if (!puesto || !puesto.disponible) return;

      puestoModalActual = puesto;
      modalPuestoInfo.textContent = `${puesto.nombre} (${puesto.zona}) · ${puesto.plato} · Espera estimada: ${puesto.esperaMin} min.`;
      errorVisitante.textContent = "";
      inputVisitante.value = "";
      selectPorciones.value = "1";

      if (typeof modalTurno.showModal === "function") {
        modalTurno.showModal();
        inputVisitante.focus();
      }
      return;
    }

    // Cancelar ticket
    const btnCancelTicket = event.target.closest(".btn-cancelar-ticket");
    if (btnCancelTicket) {
      const codigo = btnCancelTicket.dataset.codigo;
      turnosActivos = turnosActivos.filter((t) => t.codigo !== codigo);
      escribirStorage(KEYS.TURNOS, turnosActivos);
      actualizarTodo();
      anunciar(`Turno #${codigo} cancelado.`);
    }
  });

  // Control del modal de turno
  function cerrarModalTurno() {
    if (typeof modalTurno.close === "function") {
      modalTurno.close();
    }
    puestoModalActual = null;
  }

  btnCerrarModal.addEventListener("click", cerrarModalTurno);
  btnCancelarTurno.addEventListener("click", cerrarModalTurno);

  formTurno.addEventListener("submit", (event) => {
    event.preventDefault();
    const visitante = inputVisitante.value.trim();

    if (visitante.length < 2) {
      errorVisitante.textContent = "Ingresa un nombre válido (mínimo 2 caracteres).";
      inputVisitante.focus();
      return;
    }

    if (!puestoModalActual) return;

    const codigo = String(Math.floor(100 + Math.random() * 900));
    const nuevoTurno = {
      codigo,
      puestoId: puestoModalActual.id,
      puestoNombre: puestoModalActual.nombre,
      plato: puestoModalActual.plato,
      zona: puestoModalActual.zona,
      esperaMin: puestoModalActual.esperaMin,
      visitante,
      porciones: Number(selectPorciones.value)
    };

    turnosActivos.push(nuevoTurno);
    escribirStorage(KEYS.TURNOS, turnosActivos);

    // También agregamos automáticamente el puesto a favoritos si no estaba
    if (!favoritosIds.includes(puestoModalActual.id)) {
      favoritosIds.push(puestoModalActual.id);
      escribirStorage(KEYS.FAVORITOS, favoritosIds);
    }

    const nombrePuesto = puestoModalActual.nombre;
    cerrarModalTurno();
    actualizarTodo();
    anunciar(`Turno #${codigo} confirmado en «${nombrePuesto}» para ${visitante}.`);
  });

  // Carga inicial
  const hashInicial = window.location.hash.replace("#", "");
  if (screens[hashInicial]) {
    cambiarPantalla(hashInicial);
  }

  actualizarTodo();
});