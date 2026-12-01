const icons = {
  search: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  offline: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 2 20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.8a15 15 0 0 1 4.2-2.6"/><path d="M10.7 5.1A15 15 0 0 1 22 8.8"/><path d="M5 12.9a10 10 0 0 1 5.2-2.7"/><path d="M13.9 10.4a10 10 0 0 1 5.1 2.5"/><path d="M12 20h.01"/></svg>`,
};

const features = [
  {
    icon: icons.search,
    title: "Encuentra",
    text: "Explora los alimentos disponibles y consulta el detalle de cada uno.",
  },
  {
    icon: icons.heart,
    title: "Dona",
    text: "Registra tus donaciones y guarda tus favoritos para volver a ellos rápido.",
  },
  {
    icon: icons.offline,
    title: "Funciona sin conexión",
    text: "Si pierdes internet, tus donaciones se guardan y se envían al reconectarte.",
  },
];

export default function AboutView() {
  return `
    <div class="about">
      <h2 class="page-title">Acerca de este inventario</h2>

      <section class="about-hero">
        <p class="about-lead">
          Food bank es un sitio web que te permite encontrar los alimentos que necesites.
        </p>
      </section>

      <ul class="about-features">
        ${features
          .map(
            (f) => `
          <li class="about-feature">
            <span class="about-icon">${f.icon}</span>
            <h3>${f.title}</h3>
            <p>${f.text}</p>
          </li>`
          )
          .join("")}
      </ul>
    </div>
  `;
}