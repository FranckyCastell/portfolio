// Datos de la marca y de contacto que no dependen del idioma.
// Los textos traducibles (bio, servicios, formulario…) están en src/i18n/textos.ts.

export const marca = {
  nombre: 'Cota 120',
  // 120 m es la altura máxima en la categoría abierta de la UE: de ahí el nombre.
  autor: 'Francesc Castell',
};

export const contacto = {
  // Ya existe en Cloudflare Email Routing y reenvía a la cuenta personal.
  email: 'hola@francastell.com',
  // Vacío = no se muestra. Rellena usuario y URL cuando tengas la cuenta.
  instagram: {
    usuario: '',
    url: '',
  },
  // Endpoint de un servicio de formularios (Formspree, Web3Forms, Getform...).
  // Vacío = el formulario abre la app de correo del visitante con el mensaje preparado.
  formEndpoint: '',
};

// false mientras la web tenga fotos de ejemplo: añade noindex y no publica el sitemap.
// Cámbialo a true cuando estén las fotos reales.
export const indexar = false;
