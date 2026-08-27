const WHATSAPP_NUMBER = '5493444520791';
const PLACEHOLDER_IMAGE = 'assets/images/placeholder.svg';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Catálogo: para agregar/quitar un producto, editar este array (no hace falta tocar el HTML).
const productos = [
  { categoria: 'tortas', nombre: 'Matilda', slug: 'torta_matilda', descripcion: 'Bizcochuelo de chocolate con dulce de leche y ganache.' },
  { categoria: 'tortas', nombre: 'Red Velvet', slug: 'torta_red_velvet', descripcion: 'Bizcochuelo aterciopelado de cacao con frosting de queso crema.' },
  { categoria: 'tortas', nombre: 'Cheesecake', slug: 'torta_cheesecake', descripcion: 'Cheesecake horneado con coulis de frutos rojos.' },
  { categoria: 'tortas', nombre: 'Carrot Cake', slug: 'torta_carrot_cake', descripcion: 'Bizcochuelo de zanahoria y especias con frosting de queso crema.' },
  { categoria: 'tortas', nombre: 'Tiramisú', slug: 'torta_tiramisu', descripcion: 'Bizcochuelo embebido en café con crema de mascarpone y cacao.' },
  { categoria: 'tortas', nombre: 'Selva Negra', slug: 'torta_selva_negra', descripcion: 'Bizcochuelo de chocolate con cerezas y crema chantilly.' },
  { categoria: 'tortas', nombre: 'Chajá', slug: 'torta_chaja', descripcion: 'Merengue, crema y duraznos entre capas de bizcochuelo.' },
  { categoria: 'tortas', nombre: 'Chocotorta', slug: 'torta_chocotorta', descripcion: 'Capas de galletitas de chocolate con dulce de leche y queso crema.' },
  { categoria: 'tortas', nombre: 'Rogel', slug: 'torta_rogel', descripcion: 'Capas finas de masa con dulce de leche y merengue italiano.' },
  { categoria: 'tortas', nombre: 'Brownie', slug: 'torta_brownie', descripcion: 'Bizcochuelo húmedo de chocolate y nueces.' },
  { categoria: 'tortas', nombre: 'Limón y Arándanos', slug: 'torta_limon_y_arandanos', descripcion: 'Bizcochuelo de limón con curd cítrico y arándanos.' },
  { categoria: 'tortas', nombre: 'Pistacho y Frutos Rojos', slug: 'torta_pistacho_y_frutos_rojos', descripcion: 'Crema de pistacho con frutos rojos frescos.' },
  { categoria: 'tortas', nombre: 'Torta Helada', slug: 'torta_helada', descripcion: 'Postre helado de crema y chocolate, ideal para el calor.' },
  { categoria: 'tortas', nombre: 'Torta Salada', slug: 'torta_salada', descripcion: 'Capas de pan de miga con rellenos salados a elección.' },
  { categoria: 'tartas', nombre: 'Lemon Pie', slug: 'tarta_lemon_pie', descripcion: 'Base de masa dulce con curd de limón y merengue tostado.' },
  { categoria: 'tartas', nombre: 'Frutilla', slug: 'tarta_frutilla', estacional: true, descripcion: 'Base de masa dulce con crema pastelera y frutillas frescas.' },
  { categoria: 'tartas', nombre: 'Durazno', slug: 'tarta_durazno', estacional: true, descripcion: 'Base de masa dulce con crema y duraznos en almíbar.' },
  { categoria: 'tartas', nombre: 'Frutal', slug: 'tarta_frutal', estacional: true, descripcion: 'Base de masa dulce con crema pastelera y frutas de estación.' },
  { categoria: 'tartas', nombre: 'Coco', slug: 'tarta_coco', descripcion: 'Base de masa dulce con dulce de leche y coco rallado.' },
  { categoria: 'tartas', nombre: 'Pastafrola', slug: 'tarta_pastafrola', descripcion: 'Masa quebrada rellena de dulce de membrillo o batata.' },
  { categoria: 'tartas', nombre: 'Ricota', slug: 'tarta_ricota', descripcion: 'Masa quebrada rellena de ricota, huevo y limón.' },
  { categoria: 'tartas', nombre: 'Brownie', slug: 'tarta_brownie', descripcion: 'Base de brownie de chocolate con dulce de leche y merengue.' },
];

const sizesByCategory = {
  tortas: 'Disponibles en diámetros de 16 cm, 18 cm y 20 cm.',
  tartas: 'Disponibles en diámetros de 20 cm y 24 cm.',
};

// Galería de tortas personalizadas: alimenta el carrusel de 3 filas.
// Cada fila del carrusel tiene sus propias fotos (ningún producto se repite entre filas).
const galeriaRows = [
  [
    { src: 'assets/images/galeria_vintage.jpg', alt: 'Torta personalizada con flores y mariposas' },
    { src: 'assets/images/galeria_luna_y_sol.jpg', alt: 'Torta personalizada sol y luna' },
    { src: 'assets/images/galeria_dia_de_la_madre.jpg', alt: 'Torta personalizada Día de la Madre' },
    { src: 'assets/images/galeria_cumpleanos.jpg', alt: 'Torta personalizada de cumpleaños' },
    { src: 'assets/images/galeria_hombre_arana.jpg', alt: 'Torta personalizada temática' },
    { src: 'assets/images/galeria_caja.jpg', alt: 'Torta personalizada sol y luna, presentación en caja' },
    { src: 'assets/images/galeria_dos_pisos.jpg', alt: 'Torta personalizada de dos pisos para quince años' },
  ],
  [
    { src: 'assets/images/galeria_dulces.jpg', alt: 'Torta personalizada con caramelos y golosinas' },
    { src: 'assets/images/galeria_bandera.jpg', alt: 'Torta personalizada bandera argentina' },
    { src: 'assets/images/galeria_lila_cumple.jpg', alt: 'Torta personalizada de cumpleaños en lila' },
    { src: 'assets/images/galeria_flores_blancas.jpg', alt: 'Torta personalizada con flores blancas y rosadas' },
    { src: 'assets/images/galeria_corazon.jpg', alt: 'Torta personalizada en forma de corazón' },
    { src: 'assets/images/galeria_muneca.jpg', alt: 'Torta personalizada de muñeca' },
  ],
  [
    { src: 'assets/images/galeria_rosas.jpg', alt: 'Torta personalizada con rosas rosadas' },
    { src: 'assets/images/galeria_choco_corazon.jpg', alt: 'Torta personalizada de chocolate en forma de corazón' },
    { src: 'assets/images/galeria_telarana.jpg', alt: 'Torta personalizada de chocolate con telaraña' },
    { src: 'assets/images/galeria_trufas.jpg', alt: 'Torta personalizada de trufas de chocolate' },
    { src: 'assets/images/galeria_conejito.jpg', alt: 'Torta personalizada de conejito' },
    { src: 'assets/images/galeria_vintage_violeta.jpg', alt: 'Torta personalizada vintage en violeta' },
    { src: 'assets/images/galeria_messi.jpg', alt: 'Torta personalizada temática fútbol' },
  ],
];

let revealObserver;

function buildConsultaLink(nombreProducto) {
  const mensaje = `Hola, quisiera consultar disponibilidad y precio de: ${nombreProducto}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

function renderProductos(filtro) {
  const grid = document.getElementById('productGrid');
  const sizeNote = document.getElementById('menuSizeNote');
  grid.innerHTML = '';
  sizeNote.textContent = sizesByCategory[filtro];

  productos
    .filter((p) => p.categoria === filtro)
    .forEach((producto, index) => {
      const card = document.createElement('article');
      card.className = 'product-card reveal';
      card.style.transitionDelay = `${Math.min(index, 6) * 0.06}s`;

      card.innerHTML = `
        <div class="product-photo-wrap" data-lightbox-trigger data-caption="${producto.nombre}" data-description="${producto.descripcion || ''}">
          <img class="product-photo" src="assets/images/${producto.slug}.jpg" alt="${producto.nombre}"
               loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMAGE}';">
        </div>
        <div class="product-body">
          <h3 class="product-name">${producto.nombre}</h3>
          <span class="product-tag">Precios sujetos a cotización</span>
          ${producto.estacional ? '<p class="product-note">Sujeto a disponibilidad de fruta de estación.</p>' : ''}
          <a class="product-consult" href="${buildConsultaLink(producto.nombre)}" target="_blank" rel="noopener">
            Consultar <span>&rarr;</span>
          </a>
        </div>
      `;

      grid.appendChild(card);
      if (revealObserver) revealObserver.observe(card);
    });
}

function selectTab(filtro) {
  document.querySelectorAll('.menu-tab').forEach((tab) => {
    const active = tab.dataset.filter === filtro;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderProductos(filtro);
}

function initMenuTabs() {
  document.querySelectorAll('.menu-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.filter));
  });
}

function initGotoTabLinks() {
  document.querySelectorAll('[data-goto-tab]').forEach((link) => {
    link.addEventListener('click', () => selectTab(link.dataset.gotoTab));
  });
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// La barra se esconde al bajar y reaparece al subir, en cualquier tamaño de pantalla.
// Con el scroll con inercia (Lenis) el scroll avanza en muchos pasos chiquitos por
// frame, y algunos de esos pasos pueden tener signo contrario por un instante; si
// reaccionábamos a cada paso individual, la barra "titubeaba" (parecían dos
// animaciones peleando). Para evitarlo, sólo reacciona a un movimiento sostenido
// en una misma dirección, así queda una sola animación limpia.
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  const nav = document.getElementById('mainNav');
  const TOGGLE_THRESHOLD = 60;
  let lastScrollY = window.scrollY;
  let direction = 0;
  let accumulated = 0;

  function onScroll() {
    const currentY = window.scrollY;
    header.classList.toggle('is-scrolled', currentY > 40);

    const navOpen = nav.classList.contains('is-open');
    const delta = currentY - lastScrollY;
    lastScrollY = currentY;

    if (navOpen || currentY <= 80) {
      header.classList.remove('is-hidden');
      direction = 0;
      accumulated = 0;
      return;
    }

    const currentDirection = delta > 0 ? 1 : delta < 0 ? -1 : direction;
    if (currentDirection !== direction) {
      direction = currentDirection;
      accumulated = 0;
    }
    accumulated += Math.abs(delta);

    if (accumulated > TOGGLE_THRESHOLD) {
      header.classList.toggle('is-hidden', direction > 0);
    }
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );
  items.forEach((item) => revealObserver.observe(item));
}

// Parallax: un único loop de scroll (rAF) mueve la foto del hero y las imágenes
// marcadas con .parallax-img según su posición en la pantalla. Se desactiva
// por completo si el usuario prefiere menos movimiento.
function initParallax() {
  if (prefersReducedMotion) return;

  const heroPhoto = document.getElementById('heroPhoto');
  const layers = Array.from(document.querySelectorAll('.parallax-img')).map((img) => ({
    el: img,
    speed: parseFloat(img.dataset.speed) || 0.1,
  }));

  let ticking = false;

  function update() {
    ticking = false;
    const viewportH = window.innerHeight;
    const viewportCenter = viewportH / 2;

    if (heroPhoto) {
      const py = Math.min(window.scrollY * 0.06, 24);
      heroPhoto.style.setProperty('--hero-py', `${py}px`);
    }

    layers.forEach(({ el, speed }) => {
      const rect = el.getBoundingClientRect();
      const elCenter = rect.top + rect.height / 2;
      const offset = (viewportCenter - elCenter) * speed;
      const clamped = Math.max(-40, Math.min(40, offset));
      el.style.setProperty('--py', `${clamped}px`);
    });
  }

  function onScrollOrResize() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  update();
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
}

// Carrusel de la galería: 3 filas infinitas, cada una con sus propias fotos
// (ninguna se repite entre filas) duplicadas una vez para el loop sin cortes.
function buildCarousel() {
  const rows = document.querySelectorAll('#galleryCarousel .carousel-row');
  if (!rows.length) return;

  rows.forEach((row, rowIndex) => {
    const track = row.querySelector('.carousel-track');
    const orderedOnce = galeriaRows[rowIndex] || [];
    const sequence = [...orderedOnce, ...orderedOnce]; // duplicado para el loop -50%

    track.innerHTML = sequence
      .map(
        (item, i) => `
        <figure class="carousel-card" data-lightbox-trigger data-caption="${item.alt}" ${i >= orderedOnce.length ? 'aria-hidden="true"' : ''}>
          <img src="${item.src}" alt="${i >= orderedOnce.length ? '' : item.alt}" loading="lazy">
        </figure>
      `
      )
      .join('');

    track.style.setProperty('--duration', `${row.dataset.duration || 45}s`);
    track.style.setProperty('--anim-dir', row.dataset.direction === 'right' ? 'reverse' : 'normal');
  });
}

// Lightbox: click en cualquier foto marcada con data-lightbox-trigger la abre en grande.
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxDescription = document.getElementById('lightboxDescription');
  const closeBtn = document.getElementById('lightboxClose');

  function open(src, caption, description) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    lightboxCaption.textContent = caption || '';
    lightboxDescription.textContent = description || '';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox-trigger]');
    if (!trigger) return;
    const img = trigger.querySelector('img');
    if (!img) return;
    open(img.src, trigger.dataset.caption, trigger.dataset.description);
  });

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) close();
  });
}

// Botones "magnéticos": un resplandor sigue al cursor dentro del botón.
function initMagneticButtons() {
  if (prefersReducedMotion) return;

  document.querySelectorAll('.btn-magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--x', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--y', `${e.clientY - rect.top}px`);
    });
  });
}

// Scroll con inercia (Lenis): el scroll de toda la página se siente más fluido,
// con un poco de peso, en vez del salto seco del scroll nativo. Se apaga solo si
// el usuario prefiere menos movimiento, o si la librería no llegó a cargar (CDN caído).
function initSmoothScroll() {
  if (prefersReducedMotion || typeof Lenis === 'undefined') return;

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Los links con # (nav, "Ver Tortas/Tartas", flecha del hero) usan el scroll
  // suave de Lenis en vez del salto instantáneo del navegador.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -20, duration: 1.2 });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initScrollReveal();
  renderProductos('tortas');
  buildCarousel();
  initLightbox();
  initMenuTabs();
  initGotoTabLinks();
  initMobileNav();
  initHeaderScroll();
  initParallax();
  initMagneticButtons();
  document.getElementById('year').textContent = new Date().getFullYear();
});
