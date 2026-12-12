/* ==========================================================================
   PETROPERÚ | CONECTA — LÓGICA INTERACTIVA EN JAVASCRIPT PURO
   Simulación local de datos de demostración sin conexiones externas.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. DATOS DE DEMOSTRACIÓN (FICTICIOS / REFERENCIALES)
  // ------------------------------------------------------------------------
  const SEGMENT_CONFIG = {
    conductores: {
      title: 'Conductores Particulares',
      userName: 'Carlos Mendoza',
      userRole: 'Conductor Particular',
      initials: 'CM',
      menu: [
        { id: 'inicio', label: 'Inicio', icon: 'home' },
        { id: 'combustibles', label: 'Combustibles', icon: 'fuel' },
        { id: 'estaciones', label: 'Estaciones', icon: 'pin' },
        { id: 'precios', label: 'Precios', icon: 'tag' },
        { id: 'favoritos', label: 'Mis favoritos', icon: 'heart' },
        { id: 'configuracion', label: 'Configuración', icon: 'settings' }
      ]
    },
    transportistas: {
      title: 'Transportistas Independientes',
      userName: 'Jorge Huamán',
      userRole: 'Transportista Carga Pesada',
      initials: 'JH',
      menu: [
        { id: 'inicio', label: 'Inicio', icon: 'home' },
        { id: 'rutas', label: 'Rutas', icon: 'route' },
        { id: 'estaciones', label: 'Estaciones', icon: 'pin' },
        { id: 'alertas', label: 'Alertas', icon: 'bell' },
        { id: 'recorridos', label: 'Mis recorridos', icon: 'truck' },
        { id: 'configuracion', label: 'Configuración', icon: 'settings' }
      ]
    },
    empresas: {
      title: 'Empresas Industriales',
      userName: 'Elena Vargas',
      userRole: 'Jefa de Compras • Minera Sur',
      initials: 'EV',
      menu: [
        { id: 'inicio', label: 'Inicio', icon: 'home' },
        { id: 'cotizaciones', label: 'Cotizaciones', icon: 'file' },
        { id: 'pedidos', label: 'Pedidos', icon: 'box' },
        { id: 'documentos', label: 'Documentos', icon: 'folder' },
        { id: 'contacto', label: 'Contacto', icon: 'phone' },
        { id: 'configuracion', label: 'Configuración', icon: 'settings' }
      ]
    }
  };

  const ICONS = {
    home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    fuel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 22V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17"></path><path d="M15 10h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L19 5"></path><line x1="6" y1="8" x2="12" y2="8"></line></svg>',
    pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>',
    heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
    route: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="19" r="3"></circle><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"></path><circle cx="18" cy="5" r="3"></circle></svg>',
    bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>',
    truck: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>',
    file: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
    box: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>',
    folder: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>',
    phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>'
  };

  const DRIVER_STATIONS = [
    {
      id: 'st-1',
      name: 'E.S. Petroperú Av. Javier Prado',
      zone: 'San Isidro, Lima',
      address: 'Av. Javier Prado Este 1420, San Isidro (Ejemplo)',
      distance: '1.2 km',
      regularPrice: 15.89,
      premiumPrice: 17.45,
      fuels: ['regular', 'premium'],
      services: 'Tienda • Aire y Agua • Pago QR'
    },
    {
      id: 'st-2',
      name: 'E.S. Petroperú Óvalo Gutiérrez',
      zone: 'Miraflores, Lima',
      address: 'Av. Santa Cruz 810, Miraflores (Ejemplo)',
      distance: '2.4 km',
      regularPrice: 15.95,
      premiumPrice: 17.49,
      fuels: ['regular', 'premium'],
      services: 'Minimarket • Lavado Rápido'
    },
    {
      id: 'st-3',
      name: 'E.S. Petroperú Caminos del Inca',
      zone: 'Santiago de Surco, Lima',
      address: 'Av. Caminos del Inca 2190, Surco (Ejemplo)',
      distance: '3.8 km',
      regularPrice: 15.79,
      premiumPrice: 17.35,
      fuels: ['regular', 'premium'],
      services: 'Atención 24h • Inflado digital'
    },
    {
      id: 'st-4',
      name: 'E.S. Petroperú Raúl Ferrero',
      zone: 'La Molina, Lima',
      address: 'Av. Raúl Ferrero 1150, La Molina (Ejemplo)',
      distance: '5.1 km',
      regularPrice: 15.85,
      premiumPrice: 17.40,
      fuels: ['regular'],
      services: 'Tienda • Lubricantes'
    }
  ];

  const CORRIDOR_ROUTES = {
    norte: {
      origin: 'Callao - Terminal Portuario',
      destination: 'Trujillo - Parque Industrial',
      totalKm: 560,
      stations: [
        { id: 'rt-1', name: 'E.S. Petroperú Ancón Ruta', km: 42, price: 15.10, stock: 'available', stockLabel: 'Disponible', cx: 145, cy: 215 },
        { id: 'rt-2', name: 'E.S. Petroperú Huacho Carga', km: 148, price: 14.95, stock: 'available', stockLabel: 'Disponible', cx: 235, cy: 170 },
        { id: 'rt-3', name: 'E.S. Petroperú Chimbote Sur', km: 425, price: 15.05, stock: 'limited', stockLabel: 'Stock limitado', cx: 365, cy: 118 },
        { id: 'rt-4', name: 'E.S. Petroperú Moche Industrial', km: 545, price: 15.20, stock: 'empty', stockLabel: 'Sin stock', cx: 445, cy: 86 }
      ]
    },
    sur: {
      origin: 'Lima - Villa El Salvador',
      destination: 'Arequipa - Parque Río Seco',
      totalKm: 1010,
      stations: [
        { id: 'rt-5', name: 'E.S. Petroperú Cañete Km 144', km: 144, price: 14.90, stock: 'available', stockLabel: 'Disponible', cx: 150, cy: 212 },
        { id: 'rt-6', name: 'E.S. Petroperú Ica Panamericana', km: 302, price: 14.85, stock: 'available', stockLabel: 'Disponible', cx: 255, cy: 162 },
        { id: 'rt-7', name: 'E.S. Petroperú Nazca Terminal', km: 448, price: 15.15, stock: 'limited', stockLabel: 'Stock limitado', cx: 350, cy: 122 },
        { id: 'rt-8', name: 'E.S. Petroperú Camaná Costa', km: 835, price: 15.30, stock: 'available', stockLabel: 'Disponible', cx: 440, cy: 88 }
      ]
    },
    centro: {
      origin: 'Lima - Santa Anita',
      destination: 'Huancayo - El Tambo',
      totalKm: 310,
      stations: [
        { id: 'rt-9', name: 'E.S. Petroperú Chosica Km 36', km: 36, price: 15.25, stock: 'available', stockLabel: 'Disponible', cx: 155, cy: 210 },
        { id: 'rt-10', name: 'E.S. Petroperú La Oroya Hub', km: 176, price: 15.40, stock: 'limited', stockLabel: 'Stock limitado', cx: 285, cy: 152 },
        { id: 'rt-11', name: 'E.S. Petroperú Jauja Valle', km: 264, price: 15.18, stock: 'available', stockLabel: 'Disponible', cx: 410, cy: 102 }
      ]
    }
  };

  // ------------------------------------------------------------------------
  // 2. ESTADO DE LA APLICACIÓN
  // ------------------------------------------------------------------------
  const state = {
    activeSegment: 'conductores',
    activeSectionBySegment: {
      conductores: 'inicio',
      transportistas: 'inicio',
      empresas: 'inicio'
    },
    driver: {
      vehicleBrand: 'Toyota',
      vehicleModel: 'Corolla 2022',
      vehicleEngine: '1.8L Gasolina',
      selectedFuel: 'premium',
      selectedStationId: 'st-1',
      favoriteStationIds: ['st-1'],
      locationQuery: 'San Isidro, Lima',
      fuelFilter: 'all'
    },
    transporter: {
      corridorKey: 'norte',
      origin: CORRIDOR_ROUTES.norte.origin,
      destination: CORRIDOR_ROUTES.norte.destination,
      confirmedStopIds: ['rt-2'],
      suggestedStationId: 'rt-2',
      suggestionState: 'pending' // 'pending' | 'accepted' | 'dismissed'
    },
    corporate: {
      docs: {
        ruc: { attached: true, fileName: 'ficha_ruc_20601234567_demo.pdf' },
        poder: { attached: false, fileName: '' },
        vigencia: { attached: false, fileName: '' }
      },
      quoteSubmitted: false
    }
  };

  // ------------------------------------------------------------------------
  // 3. UTILIDADES DE INTERFAZ (TOASTS Y MODAL)
  // ------------------------------------------------------------------------
  const toastContainer = document.getElementById('toastContainer');
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast-item ${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3400);
  }

  const modalBackdrop = document.getElementById('appModalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalFooter = document.getElementById('modalFooter');

  function openModal({ title, bodyHtml, footerHtml = '' }) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalFooter.innerHTML = footerHtml || '<button type="button" class="btn btn-navy btn-sm" id="defaultModalOk">Cerrar</button>';
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');

    const defaultOk = document.getElementById('defaultModalOk');
    if (defaultOk) defaultOk.addEventListener('click', closeModal);
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // ------------------------------------------------------------------------
  // 4. NAVEGACIÓN ENTRE SEGMENTOS Y MENÚ LATERAL
  // ------------------------------------------------------------------------
  const sidebarNav = document.getElementById('sidebarNav');
  const sidebarSegmentTitle = document.getElementById('sidebarSegmentTitle');
  const userAvatar = document.getElementById('userAvatar');
  const userDisplayName = document.getElementById('userDisplayName');
  const userDisplayRole = document.getElementById('userDisplayRole');

  function renderSidebar() {
    const seg = SEGMENT_CONFIG[state.activeSegment];
    const activeSection = state.activeSectionBySegment[state.activeSegment];
    sidebarSegmentTitle.textContent = seg.title;

    sidebarNav.innerHTML = seg.menu
      .map((item) => {
        const isActive = item.id === activeSection ? 'active' : '';
        return `
          <button type="button" class="sidebar-link ${isActive}" data-section="${item.id}">
            ${ICONS[item.icon] || ''}
            <span>${item.label}</span>
          </button>
        `;
      })
      .join('');

    sidebarNav.querySelectorAll('.sidebar-link').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sectionId = btn.dataset.section;
        state.activeSectionBySegment[state.activeSegment] = sectionId;
        renderSidebar();
        handleSidebarSectionAction(sectionId);
        document.getElementById('sidebar').classList.remove('mobile-open');
      });
    });
  }

  function handleSidebarSectionAction(sectionId) {
    if (sectionId === 'inicio') return;

    if (state.activeSegment === 'conductores') {
      if (sectionId === 'combustibles') {
        document.querySelector('.fuels-column')?.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'estaciones' || sectionId === 'precios') {
        document.querySelector('.stations-list-section')?.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'favoritos') {
        const favs = DRIVER_STATIONS.filter((s) => state.driver.favoriteStationIds.includes(s.id));
        openModal({
          title: 'Mis estaciones favoritas (Demo)',
          bodyHtml: favs.length
            ? `<ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;">${favs
                .map((f) => `<li><strong>${f.name}</strong> — ${f.address} (${f.distance})</li>`)
                .join('')}</ul>`
            : '<p>Aún no has marcado estaciones favoritas. Haz clic en el corazón de cualquier estación para guardarla.</p>'
        });
      } else if (sectionId === 'configuracion') {
        openVehicleConfigModal();
      }
    } else if (state.activeSegment === 'transportistas') {
      if (sectionId === 'rutas') {
        document.getElementById('routePlannerForm')?.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'estaciones') {
        document.querySelector('.route-stations-panel')?.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'alertas') {
        openModal({
          title: 'Alertas operativas en corredor (Ejemplo)',
          bodyHtml: `
            <p style="margin-bottom:10px;"><strong>• E.S. Petroperú Moche Industrial:</strong> Sin stock temporal de Diésel B5 S-50 (ejemplo simulado).</p>
            <p><strong>• E.S. Petroperú Chimbote Sur:</strong> Stock limitado reportado hace 15 min.</p>
          `
        });
      } else if (sectionId === 'recorridos') {
        openModal({
          title: 'Historial de recorridos planificados',
          bodyHtml: `<p>Corredor actual: <strong>${state.transporter.origin}</strong> → <strong>${state.transporter.destination}</strong> con ${state.transporter.confirmedStopIds.length} parada(s) confirmada(s).</p>`
        });
      }
    } else if (state.activeSegment === 'empresas') {
      if (sectionId === 'cotizaciones') {
        document.getElementById('corporateQuoteForm')?.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'documentos') {
        document.getElementById('documentsChecklist')?.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'pedidos') {
        openModal({
          title: 'Pedidos corporativos recientes (Ejemplo)',
          bodyHtml: '<p><strong>PED-2026-0841:</strong> 8,000 gal Diésel B5 S-50 UV — Entregado en Planta Lurín (Simulación).</p>'
        });
      } else if (sectionId === 'contacto') {
        openModal({
          title: 'Ejecutivo comercial asignado (Demo)',
          bodyHtml: '<p><strong>Ing. Ricardo Salazar</strong><br>Atención Gran Industria y Mayoristas<br>Correo ejemplo: ventas.industria@petroperu-demo.pe</p>'
        });
      }
    }
  }

  function switchSegment(segmentKey) {
    if (!SEGMENT_CONFIG[segmentKey]) return;
    state.activeSegment = segmentKey;

    // Actualizar pills superiores
    document.querySelectorAll('.segment-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.segment === segmentKey);
    });

    // Mostrar vista central correspondiente
    document.querySelectorAll('.segment-view').forEach((view) => {
      view.classList.toggle('active', view.dataset.segment === segmentKey);
    });

    // Actualizar perfil del encabezado
    const cfg = SEGMENT_CONFIG[segmentKey];
    userAvatar.textContent = cfg.initials;
    userDisplayName.textContent = cfg.userName;
    userDisplayRole.textContent = cfg.userRole;

    renderSidebar();
    renderPetroAsiste();
  }

  document.querySelectorAll('.segment-pill').forEach((pill) => {
    pill.addEventListener('click', () => switchSegment(pill.dataset.segment));
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('mobile-open');
  });

  // ------------------------------------------------------------------------
  // 5. LÓGICA INTERFAZ 1: CONDUCTORES PARTICULARES
  // ------------------------------------------------------------------------
  function computeRecommendedFuelForVehicle(brand, model) {
    const text = `${brand} ${model}`.toLowerCase();
    const regularKeywords = ['yaris', 'rio', 'picanto', 'spark', 'versa', 'sail', 'gol', 'logan', 'tiida', 'accent'];
    const isRegular = regularKeywords.some((kw) => text.includes(kw));
    if (isRegular) {
      return {
        fuelKey: 'regular',
        fuelName: 'Gasolina Regular',
        reason: `Para ${brand} ${model} de uso urbano estándar, Gasolina Regular ofrece combustión estable y ahorro por galón.`
      };
    }
    return {
      fuelKey: 'premium',
      fuelName: 'Gasolina Premium',
      reason: `Para ${brand} ${model}, Gasolina Premium de alto octanaje optimiza la respuesta del motor y mantiene limpios los inyectores.`
    };
  }

  function updateDriverFuelSelectionUI() {
    document.querySelectorAll('.fuel-card').forEach((card) => {
      const isSelected = card.dataset.fuel === state.driver.selectedFuel;
      card.classList.toggle('selected-fuel', isSelected);
      const selectBtn = card.querySelector('[data-action="select-fuel"]');
      if (selectBtn) {
        selectBtn.textContent = isSelected ? 'Seleccionado ✓' : 'Seleccionar';
      }
    });
  }

  function renderFeaturedStation() {
    const st = DRIVER_STATIONS.find((s) => s.id === state.driver.selectedStationId) || DRIVER_STATIONS[0];
    document.getElementById('featuredStationName').textContent = st.name;
    document.getElementById('featuredStationAddress').textContent = st.address;
    document.getElementById('featuredStationDistance').textContent = st.distance;
    document.getElementById('featuredStationPrices').textContent =
      `Regular S/ ${st.regularPrice.toFixed(2)} • Premium S/ ${st.premiumPrice.toFixed(2)}`;

    const favBtn = document.getElementById('toggleFavoriteStationBtn');
    const isFav = state.driver.favoriteStationIds.includes(st.id);
    favBtn.classList.toggle('is-fav', isFav);
  }

  function renderDriverStationsList() {
    const grid = document.getElementById('driverStationsGrid');
    const query = state.driver.locationQuery.trim().toLowerCase();
    const filter = state.driver.fuelFilter;

    const filtered = DRIVER_STATIONS.filter((st) => {
      const matchesFuel = filter === 'all' || st.fuels.includes(filter);
      const matchesQuery =
        !query ||
        st.zone.toLowerCase().includes(query) ||
        st.name.toLowerCase().includes(query) ||
        st.address.toLowerCase().includes(query);
      return matchesFuel && matchesQuery;
    });

    const listToShow = filtered.length ? filtered : DRIVER_STATIONS;
    document.getElementById('stationResultsCount').textContent = filtered.length
      ? `Mostrando ${filtered.length} estación(es) de ejemplo`
      : `Sin coincidencias exactas para "${state.driver.locationQuery}". Mostrando red cercana:`;

    grid.innerHTML = listToShow
      .map(
        (st) => `
        <article class="station-mini-item">
          <div>
            <h4>${st.name}</h4>
            <p>${st.address} • <strong>${st.distance}</strong></p>
            <div class="mini-prices">Regular: S/ ${st.regularPrice.toFixed(2)} | Premium: S/ ${st.premiumPrice.toFixed(2)}</div>
          </div>
          <button type="button" class="btn btn-outline-navy btn-sm select-station-btn" data-station-id="${st.id}">
            Ver estación
          </button>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('.select-station-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.driver.selectedStationId = btn.dataset.stationId;
        renderFeaturedStation();
        document.getElementById('featuredStationCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        showToast('Estación seleccionada en tarjeta principal.');
      });
    });
  }

  // Buscador de estaciones conductores
  document.getElementById('driverSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.driver.locationQuery = document.getElementById('driverLocationInput').value;
    state.driver.fuelFilter = document.getElementById('driverFuelFilter').value;
    renderDriverStationsList();
    showToast(`Estaciones actualizadas para: ${state.driver.locationQuery || 'Lima'}`);
  });

  document.querySelectorAll('.chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const loc = chip.dataset.loc;
      document.getElementById('driverLocationInput').value = loc;
      state.driver.locationQuery = loc;
      renderDriverStationsList();
      showToast(`Zona seleccionada: ${loc}`);
    });
  });

  // Botones de tarjetas de combustible
  document.querySelectorAll('[data-action="select-fuel"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.driver.selectedFuel = btn.dataset.fuel;
      updateDriverFuelSelectionUI();
      showToast(`Combustible seleccionado: ${btn.dataset.fuel === 'premium' ? 'Gasolina Premium' : 'Gasolina Regular'}`);
    });
  });

  document.querySelectorAll('[data-action="detail-fuel"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isPrem = btn.dataset.fuel === 'premium';
      openModal({
        title: isPrem ? 'Ficha técnica: Gasolina Premium (Ejemplo)' : 'Ficha técnica: Gasolina Regular (Ejemplo)',
        bodyHtml: isPrem
          ? `<p style="margin-bottom:10px;"><strong>Octanaje referencial:</strong> 96 RON</p>
             <p style="margin-bottom:10px;"><strong>Precio ejemplo:</strong> S/ 17.45 por galón</p>
             <p>Diseñada para motores de alta compresión, inyección directa o turbocargados. Ayuda a prevenir depósitos en válvulas y mejora el rendimiento térmico.</p>`
          : `<p style="margin-bottom:10px;"><strong>Octanaje referencial:</strong> 90 RON</p>
             <p style="margin-bottom:10px;"><strong>Precio ejemplo:</strong> S/ 15.89 por galón</p>
             <p>Formulada para vehículos ligeros de uso diario con relación de compresión estándar, ofreciendo desempeño confiable y económico.</p>`
      });
    });
  });

  document.getElementById('toggleFavoriteStationBtn').addEventListener('click', () => {
    const id = state.driver.selectedStationId;
    const idx = state.driver.favoriteStationIds.indexOf(id);
    if (idx >= 0) {
      state.driver.favoriteStationIds.splice(idx, 1);
      showToast('Estación eliminada de Mis favoritos.');
    } else {
      state.driver.favoriteStationIds.push(id);
      showToast('Estación guardada en Mis favoritos.', 'success');
    }
    renderFeaturedStation();
  });

  document.getElementById('directionsBtn').addEventListener('click', () => {
    const st = DRIVER_STATIONS.find((s) => s.id === state.driver.selectedStationId) || DRIVER_STATIONS[0];
    openModal({
      title: `Cómo llegar a ${st.name}`,
      bodyHtml: `
        <p style="margin-bottom:10px;"><strong>Dirección:</strong> ${st.address}</p>
        <p style="margin-bottom:10px;"><strong>Distancia estimada:</strong> ${st.distance} (aprox. 6 min en ruta urbana simulada)</p>
        <div style="background:#F1F6FC;padding:12px;border-radius:10px;border:1px solid #DCE6F2;font-size:0.84rem;">
          Ruta sugerida: Av. Principal → Incorporación vía auxiliar → Ingreso por carril derecho con señalización PETROPERÚ.
        </div>
      `
    });
  });

  function openVehicleConfigModal() {
    openModal({
      title: 'Configurar datos de tu vehículo',
      bodyHtml: `
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Marca</label>
            <input id="modalVehBrand" type="text" value="${state.driver.vehicleBrand}" style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;">
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">Modelo y año</label>
            <input id="modalVehModel" type="text" value="${state.driver.vehicleModel}" style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;">
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-ghost btn-sm" id="cancelVehModal">Cancelar</button>
        <button type="button" class="btn btn-red btn-sm" id="saveVehModal">Guardar vehículo</button>
      `
    });
    document.getElementById('cancelVehModal').addEventListener('click', closeModal);
    document.getElementById('saveVehModal').addEventListener('click', () => {
      const b = document.getElementById('modalVehBrand').value.trim();
      const m = document.getElementById('modalVehModel').value.trim();
      if (b && m) {
        updateDriverVehicle(b, m);
        closeModal();
      }
    });
  }

  function updateDriverVehicle(brand, model) {
    state.driver.vehicleBrand = brand;
    state.driver.vehicleModel = model;
    document.getElementById('headerVehicleLabel').textContent = `${brand} ${model}`;
    const rec = computeRecommendedFuelForVehicle(brand, model);
    state.driver.selectedFuel = rec.fuelKey;
    updateDriverFuelSelectionUI();
    renderPetroAsiste();
    showToast(`Recomendación actualizada para ${brand} ${model}.`, 'success');
  }

  // ------------------------------------------------------------------------
  // 6. LÓGICA INTERFAZ 2: TRANSPORTISTAS INDEPENDIENTES
  // ------------------------------------------------------------------------
  function getCurrentCorridor() {
    return CORRIDOR_ROUTES[state.transporter.corridorKey];
  }

  function renderTransporterWorkspace() {
    const corridor = getCurrentCorridor();
    document.getElementById('mapOriginLabel').textContent = state.transporter.origin.split('-')[0].trim().slice(0, 14);
    document.getElementById('mapDestLabel').textContent = state.transporter.destination.split('-')[0].trim().slice(0, 14);
    document.getElementById('routeDistanceSummary').textContent = `${corridor.totalKm} km • ${corridor.stations.length} estaciones en ruta`;

    // Renderizar marcadores SVG
    const markersLayer = document.getElementById('mapStationMarkersLayer');
    markersLayer.innerHTML = corridor.stations
      .map((st, idx) => {
        const fill =
          st.stock === 'available' ? '#008C45' : st.stock === 'limited' ? '#D97706' : '#94A3B8';
        const isStop = state.transporter.confirmedStopIds.includes(st.id);
        return `
          <g transform="translate(${st.cx}, ${st.cy})" style="cursor:pointer;">
            ${isStop ? '<circle r="15" fill="none" stroke="#0F2D52" stroke-width="2.5" stroke-dasharray="3 2"/>' : ''}
            <circle r="10" fill="${fill}" stroke="#FFFFFF" stroke-width="2.5"/>
            <text y="3.5" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">${idx + 1}</text>
            <rect x="-46" y="13" width="92" height="18" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
            <text y="25" fill="#0F2D52" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" text-anchor="middle">Km ${st.km} • S/${st.price.toFixed(2)}</text>
          </g>
        `;
      })
      .join('');

    // Renderizar tarjetas de estaciones en ruta
    const listContainer = document.getElementById('routeStationsList');
    listContainer.innerHTML = corridor.stations
      .map((st) => {
        const badgeClass =
          st.stock === 'available'
            ? 'stock-available'
            : st.stock === 'limited'
            ? 'stock-limited'
            : 'stock-empty';
        const isStop = state.transporter.confirmedStopIds.includes(st.id);
        const disabledAttr = st.stock === 'empty' ? 'disabled' : '';
        return `
          <article class="route-station-card ${isStop ? 'is-stop' : ''}">
            <div class="rs-top">
              <h3>${st.name}</h3>
              <span class="stock-badge ${badgeClass}">${st.stockLabel}</span>
            </div>
            <div class="rs-metrics">
              <span>Distancia: <strong>Km ${st.km}</strong></span>
              <span>Precio ej.: <strong>S/ ${st.price.toFixed(2)} / gal</strong></span>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn ${isStop ? 'btn-navy' : 'btn-outline-navy'} btn-sm toggle-stop-btn" data-stop-id="${st.id}" ${disabledAttr}>
                ${st.stock === 'empty' ? 'Sin abastecimiento' : isStop ? 'Parada agregada ✓' : '+ Agregar parada'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    listContainer.querySelectorAll('.toggle-stop-btn').forEach((btn) => {
      btn.addEventListener('click', () => toggleRouteStop(btn.dataset.stopId));
    });

    renderConfirmedStopsBar();
  }

  function renderConfirmedStopsBar() {
    const corridor = getCurrentCorridor();
    const stops = corridor.stations.filter((s) => state.transporter.confirmedStopIds.includes(s.id));
    document.getElementById('stopsCountBadge').textContent = `${stops.length} parada(s)`;
    const chipsList = document.getElementById('stopsChipsList');

    if (!stops.length) {
      chipsList.innerHTML = '<span class="caption-note">Ninguna parada seleccionada aún.</span>';
      return;
    }

    chipsList.innerHTML = stops
      .map(
        (s) => `
        <span class="stop-chip">
          ${s.name} (Km ${s.km})
          <button type="button" data-remove-stop="${s.id}" aria-label="Quitar parada">&times;</button>
        </span>
      `
      )
      .join('');

    chipsList.querySelectorAll('[data-remove-stop]').forEach((btn) => {
      btn.addEventListener('click', () => toggleRouteStop(btn.dataset.removeStop));
    });
  }

  function toggleRouteStop(stationId) {
    const idx = state.transporter.confirmedStopIds.indexOf(stationId);
    if (idx >= 0) {
      state.transporter.confirmedStopIds.splice(idx, 1);
      showToast('Parada retirada del itinerario.');
    } else {
      state.transporter.confirmedStopIds.push(stationId);
      showToast('Parada agregada a tu ruta planificada.', 'success');
    }
    renderTransporterWorkspace();
    renderPetroAsiste();
  }

  document.getElementById('corridorPresetSelect').addEventListener('change', (e) => {
    const key = e.target.value;
    state.transporter.corridorKey = key;
    const corridor = CORRIDOR_ROUTES[key];
    state.transporter.origin = corridor.origin;
    state.transporter.destination = corridor.destination;
    document.getElementById('routeOriginInput').value = corridor.origin;
    document.getElementById('routeDestinationInput').value = corridor.destination;
    const bestStation = corridor.stations.find((s) => s.stock === 'available') || corridor.stations[0];
    state.transporter.confirmedStopIds = [bestStation.id];
    state.transporter.suggestedStationId = bestStation.id;
    state.transporter.suggestionState = 'pending';
    renderTransporterWorkspace();
    renderPetroAsiste();
  });

  document.getElementById('routePlannerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const orig = document.getElementById('routeOriginInput').value.trim();
    const dest = document.getElementById('routeDestinationInput').value.trim();
    if (!orig || !dest) {
      showToast('Ingresa origen y destino para trazar la ruta.');
      return;
    }
    state.transporter.origin = orig;
    state.transporter.destination = dest;
    state.transporter.suggestionState = 'pending';
    renderTransporterWorkspace();
    renderPetroAsiste();
    showToast(`Ruta actualizada: ${orig} → ${dest}`, 'success');
  });

  // ------------------------------------------------------------------------
  // 7. LÓGICA INTERFAZ 3: EMPRESAS INDUSTRIALES Y MAYORISTAS
  // ------------------------------------------------------------------------
  const corpDeliveryDateInput = document.getElementById('corpDeliveryDate');
  const defaultFutureDate = new Date();
  defaultFutureDate.setDate(defaultFutureDate.getDate() + 5);
  corpDeliveryDateInput.value = defaultFutureDate.toISOString().split('T')[0];

  function updateCorporateEstimate() {
    const qty = Number(document.getElementById('corpQuantity').value) || 0;
    const unit = document.getElementById('corpUnit').value;
    const fuel = document.getElementById('corpFuelType').value;

    const unitRate = fuel.includes('Industrial') ? 14.2 : fuel.includes('Premium') ? 16.9 : 14.85;
    const total = qty * unitRate;

    document.getElementById('estVolumeDisplay').textContent = `${qty.toLocaleString('es-PE')} ${unit}`;
    document.getElementById('estTotalDisplay').textContent = `S/ ${total.toLocaleString('es-PE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })} (Ejemplo)`;
  }

  ['corpQuantity', 'corpUnit', 'corpFuelType'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      updateCorporateEstimate();
      renderPetroAsiste();
    });
    document.getElementById(id).addEventListener('input', updateCorporateEstimate);
  });

  function updateCorporateDocsUI() {
    const docs = state.corporate.docs;
    let attachedCount = 0;

    Object.keys(docs).forEach((key) => {
      const doc = docs[key];
      const statusEl = document.getElementById(`status-${key}`);
      const fileEl = document.getElementById(`file-${key}`);
      const btnEl = document.querySelector(`.attach-doc-btn[data-doc="${key}"]`);

      if (doc.attached) {
        attachedCount += 1;
        statusEl.textContent = 'Adjuntado';
        statusEl.className = 'doc-status-badge status-attached';
        fileEl.textContent = doc.fileName;
        if (btnEl) btnEl.textContent = 'Cambiar archivo';
      } else {
        statusEl.textContent = 'Pendiente';
        statusEl.className = 'doc-status-badge status-pending';
        fileEl.textContent = 'Ningún archivo seleccionado';
        if (btnEl) btnEl.textContent = 'Adjuntar archivo';
      }
    });

    document.getElementById('docProgressPill').textContent = `${attachedCount} de 3 adjuntados`;
    renderPetroAsiste();
  }

  document.querySelectorAll('.attach-doc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      if (input) input.click();
    });
  });

  document.querySelectorAll('.hidden-file-input').forEach((input) => {
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const docKey = input.id.replace('input-', '');
      state.corporate.docs[docKey] = {
        attached: true,
        fileName: file.name
      };
      updateCorporateDocsUI();
      showToast(`Archivo adjuntado: ${file.name}`, 'success');
    });
  });

  document.getElementById('autoCompleteDemoDocsBtn').addEventListener('click', () => {
    if (!state.corporate.docs.poder.attached) {
      state.corporate.docs.poder = { attached: true, fileName: 'poder_representante_legal_demo.pdf' };
    }
    if (!state.corporate.docs.vigencia.attached) {
      state.corporate.docs.vigencia = { attached: true, fileName: 'vigencia_poder_sunarp_demo.pdf' };
    }
    updateCorporateDocsUI();
    document.getElementById('quoteValidationFeedback').className = 'quote-validation-feedback';
    showToast('Documentos pendientes simulados correctamente.', 'success');
  });

  document.getElementById('corporateQuoteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('quoteValidationFeedback');
    const fuel = document.getElementById('corpFuelType').value;
    const qty = Number(document.getElementById('corpQuantity').value);
    const dateVal = document.getElementById('corpDeliveryDate').value;
    const dest = document.getElementById('corpDestination').value.trim();

    const missingFields = [];
    if (!fuel) missingFields.push('Tipo de combustible');
    if (!qty || qty < 100) missingFields.push('Cantidad mínima de 100 unidades');
    if (!dateVal) missingFields.push('Fecha de entrega');
    if (!dest) missingFields.push('Punto de entrega / destino');

    const missingDocs = [];
    if (!state.corporate.docs.ruc.attached) missingDocs.push('Ficha RUC de la empresa');
    if (!state.corporate.docs.poder.attached) missingDocs.push('Poder del representante legal');
    if (!state.corporate.docs.vigencia.attached) missingDocs.push('Certificado de vigencia de poder');

    if (missingFields.length || missingDocs.length) {
      let msg = '<strong>No se puede enviar la solicitud todavía:</strong><ul style="margin:6px 0 0 18px;">';
      missingFields.forEach((f) => {
        msg += `<li>Completa el campo obligatorio: ${f}.</li>`;
      });
      missingDocs.forEach((d) => {
        msg += `<li>Adjunta el documento obligatorio: ${d}.</li>`;
      });
      msg += '</ul>';
      feedback.innerHTML = msg;
      feedback.className = 'quote-validation-feedback show-error';
      renderPetroAsiste();
      showToast('Revisa los campos o documentos pendientes antes de enviar.');
      return;
    }

    state.corporate.quoteSubmitted = true;
    feedback.innerHTML = `
      <strong>¡Solicitud de cotización registrada en modo demostración!</strong><br>
      Código referencial: <strong>COT-DEMO-${Math.floor(1000 + Math.random() * 9000)}</strong> • Producto: ${fuel} (${qty.toLocaleString('es-PE')} ${document.getElementById('corpUnit').value}). Un ejecutivo comercial revisará la documentación adjunta.
    `;
    feedback.className = 'quote-validation-feedback show-success';
    renderPetroAsiste();
    showToast('Solicitud de cotización enviada con éxito.', 'success');
  });

  // ------------------------------------------------------------------------
  // 8. PANEL INTELIGENTE PETROASISTE (DINÁMICO POR SEGMENTO)
  // ------------------------------------------------------------------------
  const petroAsisteBody = document.getElementById('petroAsisteBody');

  function renderPetroAsiste() {
    if (state.activeSegment === 'conductores') {
      const rec = computeRecommendedFuelForVehicle(state.driver.vehicleBrand, state.driver.vehicleModel);
      petroAsisteBody.innerHTML = `
        <div class="asiste-card">
          <span class="asiste-card-label">Recomendación para tu vehículo</span>
          <h3>${rec.fuelName} sugerida</h3>
          <p>${rec.reason}</p>
          <button type="button" class="btn btn-red btn-sm btn-full" id="asisteFindStationsBtn">
            Consultar estaciones cercanas
          </button>

          <form class="asiste-vehicle-form" id="asisteVehicleForm">
            <span style="font-size:0.75rem;font-weight:700;color:var(--color-navy);">Personalizar vehículo:</span>
            <div class="asiste-vehicle-row">
              <input type="text" id="asisteBrandInput" value="${state.driver.vehicleBrand}" placeholder="Marca (ej. Kia)" required>
              <input type="text" id="asisteModelInput" value="${state.driver.vehicleModel}" placeholder="Modelo (ej. Rio)" required>
            </div>
            <button type="submit" class="btn btn-outline-navy btn-sm">Actualizar recomendación</button>
          </form>
        </div>

        <div class="asiste-card">
          <span class="asiste-card-label">Accesos rápidos</span>
          <div class="asiste-quick-actions">
            <button type="button" class="asiste-action-tile" id="qaViewVehicle">
              <span>Ver ficha de mi vehículo</span>
              <span>→</span>
            </button>
            <button type="button" class="asiste-action-tile" id="qaOpenMap">
              <span>Abrir mapa de ruta cercana</span>
              <span>→</span>
            </button>
            <button type="button" class="asiste-action-tile" id="qaCompareFuels">
              <span>Comparar Regular vs. Premium</span>
              <span>→</span>
            </button>
          </div>
        </div>
      `;

      document.getElementById('asisteFindStationsBtn').addEventListener('click', () => {
        document.querySelector('.stations-list-section').scrollIntoView({ behavior: 'smooth' });
        showToast('Mostrando estaciones cercanas con disponibilidad.');
      });

      document.getElementById('asisteVehicleForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const brand = document.getElementById('asisteBrandInput').value.trim();
        const model = document.getElementById('asisteModelInput').value.trim();
        if (brand && model) updateDriverVehicle(brand, model);
      });

      document.getElementById('qaViewVehicle').addEventListener('click', openVehicleConfigModal);
      document.getElementById('qaOpenMap').addEventListener('click', () => {
        document.getElementById('directionsBtn').click();
      });
      document.getElementById('qaCompareFuels').addEventListener('click', () => {
        openModal({
          title: 'Comparativa rápida: Regular vs. Premium (Ejemplo)',
          bodyHtml: `
            <p style="margin-bottom:8px;"><strong>Gasolina Regular (S/ 15.89/gal):</strong> Ideal para motores convencionales y recorridos urbanos diarios.</p>
            <p><strong>Gasolina Premium (S/ 17.45/gal):</strong> Mayor octanaje y aditivos detergentes para motores modernos, turbo o de alta exigencia.</p>
          `
        });
      });
    } else if (state.activeSegment === 'transportistas') {
      const corridor = getCurrentCorridor();
      const availableStations = corridor.stations.filter((s) => s.stock !== 'empty');
      const suggested =
        availableStations.find((s) => s.id === state.transporter.suggestedStationId) ||
        availableStations[0] ||
        corridor.stations[0];

      const statusBanner =
        state.transporter.suggestionState === 'accepted'
          ? '<p style="color:var(--color-green);font-weight:700;font-size:0.8rem;margin-bottom:8px;">✓ Sugerencia aceptada y fijada en tu ruta.</p>'
          : state.transporter.suggestionState === 'dismissed'
          ? '<p style="color:var(--color-text-muted);font-style:italic;font-size:0.8rem;margin-bottom:8px;">Sugerencia descartada por el conductor.</p>'
          : '';

      petroAsisteBody.innerHTML = `
        <div class="asiste-card">
          <span class="asiste-card-label">Optimización de parada</span>
          <h3>Sugerencia en ${state.transporter.corridorKey.toUpperCase()}</h3>
          <p>Según distancia, precio referencial y stock actualizado, conviene abastecer en <strong>${suggested.name}</strong> (Km ${suggested.km}, <strong>S/ ${suggested.price.toFixed(2)}/gal</strong>).</p>
          <div class="asiste-quick-actions">
            <button type="button" class="asiste-action-tile" id="trAddStopBtn">
              <span>+ Agregar parada sugerida</span>
              <span>→</span>
            </button>
            <button type="button" class="asiste-action-tile" id="trOtherOptionsBtn">
              <span>Ver otras opciones en ruta</span>
              <span>→</span>
            </button>
            <button type="button" class="asiste-action-tile" id="trEditRouteBtn">
              <span>Editar origen o destino</span>
              <span>→</span>
            </button>
            <button type="button" class="asiste-action-tile" id="trFocusMapBtn">
              <span>Consultar mapa del corredor</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div class="asiste-card">
          <span class="asiste-card-label">Recomendación de ruta</span>
          ${statusBanner}
          <p>¿Deseas aplicar la parada estratégica en <strong>${suggested.name}</strong> para tu itinerario actual?</p>
          <div class="asiste-decision-btns">
            <button type="button" class="btn btn-navy btn-sm" id="btnAcceptRouteRec">Aceptar</button>
            <button type="button" class="btn btn-outline-navy btn-sm" id="btnModifyRouteRec">Modificar</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btnDismissRouteRec">Descartar</button>
          </div>
        </div>
      `;

      document.getElementById('trAddStopBtn').addEventListener('click', () => {
        if (!state.transporter.confirmedStopIds.includes(suggested.id)) {
          toggleRouteStop(suggested.id);
        } else {
          showToast('Esta estación ya figura en tus paradas confirmadas.');
        }
      });

      document.getElementById('trOtherOptionsBtn').addEventListener('click', () => {
        const nextCandidate =
          availableStations.find((s) => s.id !== suggested.id) || availableStations[0];
        state.transporter.suggestedStationId = nextCandidate.id;
        state.transporter.suggestionState = 'pending';
        renderPetroAsiste();
        showToast(`Alternativa evaluada: ${nextCandidate.name}`);
      });

      document.getElementById('trEditRouteBtn').addEventListener('click', () => {
        document.getElementById('routeOriginInput').focus();
        document.getElementById('routePlannerForm').scrollIntoView({ behavior: 'smooth' });
      });

      document.getElementById('trFocusMapBtn').addEventListener('click', () => {
        document.getElementById('visualMapCanvas').scrollIntoView({ behavior: 'smooth' });
      });

      document.getElementById('btnAcceptRouteRec').addEventListener('click', () => {
        state.transporter.suggestionState = 'accepted';
        if (!state.transporter.confirmedStopIds.includes(suggested.id)) {
          state.transporter.confirmedStopIds.push(suggested.id);
        }
        renderTransporterWorkspace();
        renderPetroAsiste();
        showToast('Recomendación de ruta aceptada.', 'success');
      });

      document.getElementById('btnModifyRouteRec').addEventListener('click', () => {
        document.getElementById('corridorPresetSelect').focus();
        showToast('Selecciona otro corredor o marca manualmente tus paradas.');
      });

      document.getElementById('btnDismissRouteRec').addEventListener('click', () => {
        state.transporter.suggestionState = 'dismissed';
        renderPetroAsiste();
        showToast('Sugerencia descartada. Mantienes el control de tu ruta.');
      });
    } else if (state.activeSegment === 'empresas') {
      const docs = state.corporate.docs;
      const pendingList = [];
      if (!docs.ruc.attached) pendingList.push('Ficha RUC de la empresa');
      if (!docs.poder.attached) pendingList.push('Poder del representante legal');
      if (!docs.vigencia.attached) pendingList.push('Certificado de vigencia de poder');

      const allReady = pendingList.length === 0;

      petroAsisteBody.innerHTML = `
        <div class="asiste-card">
          <span class="asiste-card-label">Revisión previa de solicitud</span>
          <h3>${allReady ? 'Expediente listo para envío' : `Faltan ${pendingList.length} documento(s)`}</h3>
          <p>${
            allReady
              ? 'Todos los documentos corporativos obligatorios están adjuntos. Puedes enviar tu solicitud de cotización.'
              : 'Antes de enviar la solicitud, adjunta los siguientes sustentos obligatorios:'
          }</p>
          <ul class="asiste-audit-list">
            <li>
              <span class="${docs.ruc.attached ? 'audit-icon-ok' : 'audit-icon-warn'}">${docs.ruc.attached ? '✓' : '!'}</span>
              <span>Ficha RUC (Activo y Habido)</span>
            </li>
            <li>
              <span class="${docs.poder.attached ? 'audit-icon-ok' : 'audit-icon-warn'}">${docs.poder.attached ? '✓' : '!'}</span>
              <span>Poder del representante legal</span>
            </li>
            <li>
              <span class="${docs.vigencia.attached ? 'audit-icon-ok' : 'audit-icon-warn'}">${docs.vigencia.attached ? '✓' : '!'}</span>
              <span>Vigencia de poder (&lt; 30 días)</span>
            </li>
          </ul>
          ${
            !allReady
              ? '<button type="button" class="btn btn-red btn-sm btn-full" id="asisteGoToDocsBtn">Ir a adjuntar documentos</button>'
              : '<button type="button" class="btn btn-navy btn-sm btn-full" id="asisteTriggerSubmitBtn">Validar y enviar ahora</button>'
          }
        </div>

        <div class="asiste-card">
          <span class="asiste-card-label">Soporte mayorista</span>
          <div class="asiste-quick-actions">
            <button type="button" class="asiste-action-tile" id="corpReqBtn">
              <span>Ver requisitos de suministro</span>
              <span>→</span>
            </button>
            <button type="button" class="asiste-action-tile" id="corpSupportBtn">
              <span>Contactar soporte comercial</span>
              <span>→</span>
            </button>
            <button type="button" class="asiste-action-tile" id="corpFaqBtn">
              <span>Preguntas frecuentes B2B</span>
              <span>→</span>
            </button>
          </div>
        </div>
      `;

      const goDocsBtn = document.getElementById('asisteGoToDocsBtn');
      if (goDocsBtn) {
        goDocsBtn.addEventListener('click', () => {
          document.getElementById('documentsChecklist').scrollIntoView({ behavior: 'smooth' });
        });
      }

      const trigSubmitBtn = document.getElementById('asisteTriggerSubmitBtn');
      if (trigSubmitBtn) {
        trigSubmitBtn.addEventListener('click', () => {
          document.getElementById('submitQuoteBtn').click();
        });
      }

      document.getElementById('corpReqBtn').addEventListener('click', () => {
        openModal({
          title: 'Requisitos para compradores mayoristas (Demo)',
          bodyHtml: `
            <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;">
              <li>RUC activo y habido con actividad económica vinculada.</li>
              <li>Vigencia de poder con antigüedad no mayor a 30 días calendario.</li>
              <li>Registro de Hidrocarburos / ficha OSINERGMIN según volumen de almacenamiento en planta.</li>
            </ul>
          `
        });
      });

      document.getElementById('corpSupportBtn').addEventListener('click', () => {
        openModal({
          title: 'Mesa de ayuda industrial (Demo)',
          bodyHtml: '<p>Horario de atención comercial: Lunes a Viernes de 8:30 a 18:00 h.<br>Central referencial: (01) 614-5000 Anexo 4200 (Ejemplo).</p>'
        });
      });

      document.getElementById('corpFaqBtn').addEventListener('click', () => {
        openModal({
          title: 'Preguntas frecuentes — Cotizaciones B2B',
          bodyHtml: `
            <p style="margin-bottom:10px;"><strong>¿Cuál es el pedido mínimo?</strong><br>Desde 1,000 galones para despacho directo en cisterna (referencial).</p>
            <p><strong>¿En cuánto tiempo recibo la propuesta económica?</strong><br>En un plazo estimado de 24 horas hábiles tras validar los documentos.</p>
          `
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 9. NOTIFICACIONES Y BÚSQUEDA GLOBAL EN BARRA SUPERIOR
  // ------------------------------------------------------------------------
  document.getElementById('notificationsBtn').addEventListener('click', () => {
    openModal({
      title: 'Centro de notificaciones (Ejemplo)',
      bodyHtml: `
        <ul style="padding-left:18px;display:flex;flex-direction:column;gap:10px;">
          <li><strong>Conductores:</strong> Precios referenciales actualizados en estaciones de San Isidro y Surco.</li>
          <li><strong>Transportistas:</strong> Stock operativo confirmado en E.S. Huacho Carga (Km 148).</li>
          <li><strong>Empresas:</strong> Recuerda adjuntar el certificado de vigencia de poder para agilizar tu cotización.</li>
        </ul>
      `
    });
  });

  document.getElementById('globalSearchInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const term = e.target.value.trim();
      if (!term) return;
      if (state.activeSegment === 'conductores') {
        document.getElementById('driverLocationInput').value = term;
        state.driver.locationQuery = term;
        renderDriverStationsList();
      }
      showToast(`Búsqueda aplicada: "${term}"`);
    }
  });

  // ------------------------------------------------------------------------
  // 10. INICIALIZACIÓN DE LA PLATAFORMA
  // ------------------------------------------------------------------------
  updateDriverFuelSelectionUI();
  renderFeaturedStation();
  renderDriverStationsList();
  renderTransporterWorkspace();
  updateCorporateEstimate();
  updateCorporateDocsUI();
  switchSegment('conductores');
});
