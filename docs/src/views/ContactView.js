const icons = {
  pin: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  locate: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="8"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
};

export default async function ContactView() {
  return `
    <div class="contact">
      <h2 class="page-title">Contacto Food-Bank</h2>

      <section class="contact-card">
        <header class="contact-card-header">
          <span class="contact-icon">${icons.pin}</span>
          <div>
            <h3>Encuentra el centro de acopio más cercano</h3>
            <p class="contact-desc">
              Consulta los centros de acopio cercanos para saber dónde
              puedes llevar tus donaciones de alimentos.
              Tu ubicación solo se solicitará cuando presiones el botón.
            </p>
          </div>
        </header>

        <div class="contact-actions">
          <button type="button" id="buscar-centros" class="btn-link contact-btn">
            ${icons.locate}
            <span>Usar mi ubicación</span>
          </button>
        </div>

        <p id="estado-ubicacion" class="sw-result contact-status"
           role="status" aria-live="polite"></p>

        <div class="contact-divider"><span>o</span></div>

        <div class="contact-field">
          <label for="direccion-usuario">O escribe tu dirección</label>
          <div class="contact-input-row">
            <input
              type="text"
              id="direccion-usuario"
              placeholder="Coordenadas (latitud y longitud)"
            />
            <button type="button" id="buscar-por-direccion"
                    class="btn-link contact-btn contact-btn-outline">
              ${icons.search}
              <span>Buscar por dirección</span>
            </button>
          </div>
        </div>

        <p id="estado-permiso-contacto" class="sw-result contact-permission">
          Consultando permiso...
        </p>

        <div id="lista-centros" class="contact-results"></div>
      </section>

      <section class="contact-card contact-mail">
        <span class="contact-icon">${icons.mail}</span>
        <div>
          <h3>Contacto</h3>
          <p class="contact-desc">¿Tienes dudas sobre las donaciones?</p>
          <a class="contact-email" href="mailto:foodbankBCS@gmail.com">
            foodbankBCS@gmail.com
          </a>
        </div>
      </section>
    </div>
  `;
}