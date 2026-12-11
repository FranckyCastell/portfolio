// Todos los textos de la interfaz en los tres idiomas.
// Los nombres de lugar (lugar y región de cada vuelo, Ciutadella, Maó) NO se traducen:
// van en su idioma local, como en las cartas. Los países sí, con Intl.DisplayNames.
//
// La historia de "Quién vuela" es un BORRADOR escrito a partir de lo que contó
// Francesc (Menorca, la costa, las cuevas y el kayak). Revísala antes de publicar.

import type { Idioma } from './idiomas';

const es = {
  meta: {
    titulo: 'Cota 120 · Fotografía aérea con dron en Menorca y Barcelona',
    descripcion:
      'Fotografía aérea con dron de Francesc Castell, menorquín en Barcelona. Sesiones para negocios y particulares, copias impresas y licencias.',
  },
  saltar: 'Saltar al contenido',
  idiomaEtiqueta: 'Idioma',
  vuelo: 'Vuelo',
  vueloCorto: 'V',
  nav: {
    etiqueta: 'Secciones',
    vuelos: 'Vuelos',
    ruta: 'Ruta',
    encargos: 'Encargos',
    quien: 'Quién vuela',
    contacto: 'Escríbeme',
  },
  // Estados del HUD (pantalla del dron). Son decorativos: los lectores de pantalla no los leen.
  hud: {
    listo: 'Listo para despegar',
    despegando: 'Despegando',
    camara: 'Bajando la cámara',
    enVuelo: 'En vuelo',
    enRuta: 'En ruta',
    enTierra: 'En tierra',
    alt: 'Alt',
    vs: 'V/S',
    cam: 'Cám',
  },
  portada: {
    lema: 'Fotografía aérea con dron · Menorca y Barcelona',
    titulo: ['Crecí a ras de agua.', 'Ahora vuelo a 120\u00a0metros.'],
    intro:
      'Soy menorquín y vivo en Barcelona. Fotografío calas, costas y paisajes desde el aire, en la isla y cuando viajo. Si quieres fotos aéreas de tu casa, tu negocio o tu viaje, puedo volar para ti.',
    verVuelos: 'Ver los vuelos',
  },
  cuaderno: {
    titulo: 'Cuaderno de vuelo',
    intro: 'Cada foto lleva el sitio, la fecha, la altura y el ángulo de la cámara. Pulsa una para verla entera.',
    vuelos: (n: number) => `${n} ${n === 1 ? 'vuelo' : 'vuelos'}`,
    paises: (n: number) => `${n} ${n === 1 ? 'país' : 'países'}`,
    ejemplo: 'Ilustraciones de ejemplo mientras preparo las fotos reales',
    ampliar: 'ampliar',
  },
  visor: {
    cerrar: 'Cerrar',
    anterior: 'Foto anterior',
    siguiente: 'Foto siguiente',
    fecha: 'Fecha',
    altura: 'Altura',
    latitud: 'Latitud',
    longitud: 'Longitud',
    pedir: 'Pedir esta foto',
    de: 'de',
  },
  ruta: {
    titulo: 'La ruta',
    intro: 'Sigue bajando: el dron vuela de una foto a la siguiente, en el orden en que las hice.',
    tramo: 'Tramo',
    salida: 'Salida',
    lineaRecta: 'en línea recta',
    total: 'Recorrido total',
    proyeccion: 'Proyección Natural Earth · retícula de 15°',
    coordenadas: 'Coordenadas redondeadas al minuto',
    descripcion: (n: number) => `Mapa del mundo con ${n} vuelos unidos por una ruta. La lista los detalla.`,
    lista: 'Vuelos en orden cronológico',
  },
  encargos: {
    titulo: 'Fotos aéreas por encargo',
    intro:
      'Si te gusta cómo se ve un sitio desde aquí arriba, puedo volar para ti. Trabajo en Menorca y en Barcelona; si es en otro lugar, cuéntamelo.',
    servicios: [
      {
        motivo: 'negocio',
        titulo: 'Para tu negocio',
        texto:
          'Alojamientos y casas de vacaciones, restaurantes, empresas de kayak o de barcos, inmobiliarias. Fotos que enseñan el sitio y lo que tiene alrededor: la cala, el pueblo, el camino de llegada.',
        accion: 'Pedir presupuesto',
      },
      {
        motivo: 'sesion',
        titulo: 'Para ti',
        texto:
          'Una sesión en una cala, remando en kayak o a bordo de una barca: un viaje en grupo, un aniversario, una pedida. Fotos vuestras con todo el paisaje alrededor.',
        accion: 'Proponer una sesión',
      },
      {
        motivo: 'copia',
        titulo: 'Copias y licencias',
        texto:
          'Cualquier foto del cuaderno, impresa para tu pared o con licencia para tu web, tu revista o tu campaña. Te envío el archivo a resolución completa con las condiciones por escrito.',
        accion: 'Preguntar por una foto',
      },
    ],
    pasosTitulo: 'Checklist de un encargo',
    pasos: [
      'Me cuentas qué quieres fotografiar, dónde y para qué.',
      'Compruebo el espacio aéreo, los permisos del lugar y la previsión, y te paso presupuesto.',
      'Volamos el día y a la hora con mejor luz.',
      'Te entrego las fotos editadas, listas para usar.',
    ],
  },
  quien: {
    titulo: 'Quién vuela',
    bio: [
      'Soy Francesc y soy de Menorca. Crecí en una isla donde el mar lo ocupa todo, y la manera que encontré de conocerla fue remando.',
      'Con el kayak entraba en cuevas que solo se ven desde el agua y llegaba a calas sin camino. Desde abajo, la costa es una pared de roca: veía cada detalle, pero nunca el dibujo entero.',
      'Ahora vivo en Barcelona y vuelo un dron que cabe en la palma de la mano. Busco lo mismo en la isla y en cada viaje: el momento en que un paisaje se ordena al mirarlo desde arriba.',
      'Antes de despegar miro la normativa del lugar, la luz y el viento. Lo que ves aquí sale de esos vuelos, editado a mano.',
    ],
    equipo: [
      { etiqueta: 'Dron', valor: 'DJI Lito 1' },
      { etiqueta: 'Sensor', valor: 'CMOS de 1/2 pulgada' },
      { etiqueta: 'Foto', valor: 'Hasta 48 MP' },
      { etiqueta: 'Peso', valor: 'Menos de 249 g' },
      { etiqueta: 'Base', valor: 'Menorca y Barcelona' },
    ],
    mapa: {
      descripcion:
        'Mapa de Menorca con el agua poco profunda de su costa, Ciutadella y Maó, y una flecha que señala Barcelona.',
      fuente: 'Costa © colaboradores de OpenStreetMap (ODbL)',
    },
  },
  contacto: {
    aterrizaje: 'Aterrizaje',
    suelo: 'A ras de agua',
    titulo: 'Escríbeme.',
    intro: 'Cuéntame qué foto te interesa o qué quieres fotografiar desde el aire. Te contesto por correo.',
    correo: 'Correo',
    nuevaPestana: '(se abre en una pestaña nueva)',
    nombre: 'Nombre',
    email: 'Correo electrónico',
    motivo: 'Qué necesitas',
    foto: 'Foto de referencia',
    opcional: '(opcional)',
    fotoEjemplo: 'Ej.: Vuelo 004',
    mensaje: 'Mensaje',
    mensajeEjemplo: 'Lugar y fechas de la sesión, uso de las fotos, tamaño de la copia…',
    trampa: 'No rellenes este campo',
    motivos: {
      negocio: 'Fotos para mi negocio',
      sesion: 'Una sesión para mí',
      copia: 'Una copia o una licencia',
      otro: 'Otra cosa',
    },
    enviar: 'Enviar mensaje',
    abrirCorreo: 'Abrir mi correo con el mensaje',
    estados: {
      enviando: 'Enviando…',
      enviado: 'Mensaje enviado. Te contesto al correo que has indicado.',
      correoAbierto: 'Se ha abierto tu app de correo con el mensaje preparado. Revísalo y envíalo desde allí.',
      error: 'No se ha podido enviar. Revisa la conexión y vuelve a intentarlo, o escríbeme a {email}.',
    },
  },
  pie: {
    hecho: 'Fotos hechas con un DJI Lito 1',
    volver: 'Volver al despegue',
  },
  e404: {
    meta: 'Página no encontrada',
    aviso: 'Error 404 · Señal perdida',
    titulo: 'Esta página no existe.',
    texto: 'Puede que el enlace esté mal escrito o que la página haya cambiado de sitio.',
    volver: 'Volver al inicio',
  },
};

export type Textos = typeof es;
export type Motivo = keyof Textos['contacto']['motivos'];

const ca: Textos = {
  meta: {
    titulo: 'Cota 120 · Fotografia aèria amb dron a Menorca i Barcelona',
    descripcion:
      'Fotografia aèria amb dron de Francesc Castell, menorquí a Barcelona. Sessions per a negocis i particulars, còpies impreses i llicències.',
  },
  saltar: 'Salta al contingut',
  idiomaEtiqueta: 'Idioma',
  vuelo: 'Vol',
  vueloCorto: 'V',
  nav: {
    etiqueta: 'Seccions',
    vuelos: 'Vols',
    ruta: 'Ruta',
    encargos: 'Encàrrecs',
    quien: 'Qui vola',
    contacto: 'Escriu-me',
  },
  hud: {
    listo: 'A punt per enlairar-se',
    despegando: "S'enlaira",
    camara: 'Baixant la càmera',
    enVuelo: 'En vol',
    enRuta: 'En ruta',
    enTierra: 'A terra',
    alt: 'Alt',
    vs: 'V/S',
    cam: 'Càm',
  },
  portada: {
    lema: 'Fotografia aèria amb dron · Menorca i Barcelona',
    titulo: ["Vaig créixer arran d'aigua.", 'Ara volo a 120\u00a0metres.'],
    intro:
      "Soc menorquí i visc a Barcelona. Fotografio cales, costes i paisatges des de l'aire, a l'illa i quan viatjo. Si vols fotos aèries de casa teva, del teu negoci o del teu viatge, puc volar per a tu.",
    verVuelos: 'Mira els vols',
  },
  cuaderno: {
    titulo: 'Quadern de vol',
    intro: "Cada foto porta el lloc, la data, l'altura i l'angle de la càmera. Prem-ne una per veure-la sencera.",
    vuelos: (n: number) => `${n} ${n === 1 ? 'vol' : 'vols'}`,
    paises: (n: number) => `${n} ${n === 1 ? 'país' : 'països'}`,
    ejemplo: "Il·lustracions d'exemple mentre preparo les fotos reals",
    ampliar: 'amplia',
  },
  visor: {
    cerrar: 'Tanca',
    anterior: 'Foto anterior',
    siguiente: 'Foto següent',
    fecha: 'Data',
    altura: 'Altura',
    latitud: 'Latitud',
    longitud: 'Longitud',
    pedir: 'Demana aquesta foto',
    de: 'de',
  },
  ruta: {
    titulo: 'La ruta',
    intro: "Continua baixant: el dron vola d'una foto a la següent, en l'ordre en què les vaig fer.",
    tramo: 'Tram',
    salida: 'Sortida',
    lineaRecta: 'en línia recta',
    total: 'Recorregut total',
    proyeccion: 'Projecció Natural Earth · retícula de 15°',
    coordenadas: 'Coordenades arrodonides al minut',
    descripcion: (n: number) => `Mapa del món amb ${n} vols units per una ruta. La llista els detalla.`,
    lista: 'Vols en ordre cronològic',
  },
  encargos: {
    titulo: 'Fotos aèries per encàrrec',
    intro:
      "Si t'agrada com es veu un lloc des d'aquí dalt, puc volar per a tu. Treballo a Menorca i a Barcelona; si és en un altre lloc, explica-m'ho.",
    servicios: [
      {
        motivo: 'negocio',
        titulo: 'Per al teu negoci',
        texto:
          "Allotjaments i cases de vacances, restaurants, empreses de caiac o de vaixells, immobiliàries. Fotos que ensenyen el lloc i el que té al voltant: la cala, el poble, el camí d'arribada.",
        accion: 'Demana pressupost',
      },
      {
        motivo: 'sesion',
        titulo: 'Per a tu',
        texto:
          "Una sessió en una cala, remant en caiac o a bord d'una barca: un viatge en grup, un aniversari, una petició de mà. Fotos vostres amb tot el paisatge al voltant.",
        accion: 'Proposa una sessió',
      },
      {
        motivo: 'copia',
        titulo: 'Còpies i llicències',
        texto:
          "Qualsevol foto del quadern, impresa per a la teva paret o amb llicència per al teu web, la teva revista o la teva campanya. T'envio l'arxiu a resolució completa amb les condicions per escrit.",
        accion: 'Pregunta per una foto',
      },
    ],
    pasosTitulo: "Checklist d'un encàrrec",
    pasos: [
      "M'expliques què vols fotografiar, on i per a què.",
      "Comprovo l'espai aeri, els permisos del lloc i la previsió, i et passo pressupost.",
      "Volem el dia i a l'hora amb millor llum.",
      "T'entrego les fotos editades, a punt per fer servir.",
    ],
  },
  quien: {
    titulo: 'Qui vola',
    bio: [
      'Soc en Francesc i soc de Menorca. Vaig créixer en una illa on la mar ho omple tot, i la manera que vaig trobar de conèixer-la va ser remant.',
      "Amb el caiac entrava a coves que només es veuen des de l'aigua i arribava a cales sense camí. Des de baix, la costa és una paret de roca: en veia cada detall, però mai el dibuix sencer.",
      "Ara visc a Barcelona i volo un dron que cap al palmell de la mà. Busco el mateix a l'illa i a cada viatge: el moment en què un paisatge s'ordena quan el mires des de dalt.",
      "Abans d'enlairar-me miro la normativa del lloc, la llum i el vent. El que veus aquí surt d'aquests vols, editat a mà.",
    ],
    equipo: [
      { etiqueta: 'Dron', valor: 'DJI Lito 1' },
      { etiqueta: 'Sensor', valor: "CMOS d'1/2 polzada" },
      { etiqueta: 'Foto', valor: 'Fins a 48 MP' },
      { etiqueta: 'Pes', valor: 'Menys de 249 g' },
      { etiqueta: 'Base', valor: 'Menorca i Barcelona' },
    ],
    mapa: {
      descripcion:
        "Mapa de Menorca amb l'aigua poc fonda de la seva costa, Ciutadella i Maó, i una fletxa que assenyala Barcelona.",
      fuente: 'Costa © col·laboradors d’OpenStreetMap (ODbL)',
    },
  },
  contacto: {
    aterrizaje: 'Aterratge',
    suelo: "Arran d'aigua",
    titulo: 'Escriu-me.',
    intro: "Explica'm quina foto t'interessa o què vols fotografiar des de l'aire. Et contesto per correu.",
    correo: 'Correu',
    nuevaPestana: "(s'obre en una pestanya nova)",
    nombre: 'Nom',
    email: 'Correu electrònic',
    motivo: 'Què necessites',
    foto: 'Foto de referència',
    opcional: '(opcional)',
    fotoEjemplo: 'P. ex.: Vol 004',
    mensaje: 'Missatge',
    mensajeEjemplo: 'Lloc i dates de la sessió, ús de les fotos, mida de la còpia…',
    trampa: 'No omplis aquest camp',
    motivos: {
      negocio: 'Fotos per al meu negoci',
      sesion: 'Una sessió per a mi',
      copia: 'Una còpia o una llicència',
      otro: 'Una altra cosa',
    },
    enviar: 'Envia el missatge',
    abrirCorreo: 'Obre el meu correu amb el missatge',
    estados: {
      enviando: "S'està enviant…",
      enviado: 'Missatge enviat. Et contesto al correu que has indicat.',
      correoAbierto: "S'ha obert la teva aplicació de correu amb el missatge preparat. Revisa'l i envia'l des d'allà.",
      error: "No s'ha pogut enviar. Revisa la connexió i torna-ho a provar, o escriu-me a {email}.",
    },
  },
  pie: {
    hecho: 'Fotos fetes amb un DJI Lito 1',
    volver: "Torna a l'enlairament",
  },
  e404: {
    meta: 'Pàgina no trobada',
    aviso: 'Error 404 · Senyal perdut',
    titulo: 'Aquesta pàgina no existeix.',
    texto: "Pot ser que l'enllaç estigui mal escrit o que la pàgina hagi canviat de lloc.",
    volver: "Torna a l'inici",
  },
};

const en: Textos = {
  meta: {
    titulo: 'Cota 120 · Drone photography in Menorca and Barcelona',
    descripcion:
      'Aerial drone photography by Francesc Castell, from Menorca and based in Barcelona. Shoots for businesses and individuals, prints and licences.',
  },
  saltar: 'Skip to content',
  idiomaEtiqueta: 'Language',
  vuelo: 'Flight',
  vueloCorto: 'F',
  nav: {
    etiqueta: 'Sections',
    vuelos: 'Flights',
    ruta: 'Route',
    encargos: 'Services',
    quien: 'Who flies',
    contacto: 'Get in touch',
  },
  hud: {
    listo: 'Ready for take-off',
    despegando: 'Taking off',
    camara: 'Tilting camera down',
    enVuelo: 'In flight',
    enRuta: 'En route',
    enTierra: 'Landed',
    alt: 'Alt',
    vs: 'V/S',
    cam: 'Cam',
  },
  portada: {
    lema: 'Aerial drone photography · Menorca and Barcelona',
    titulo: ['I grew up at sea level.', 'Now I fly at 120\u00a0metres.'],
    intro:
      "I'm from Menorca and live in Barcelona. I photograph coves, coastlines and landscapes from the air, on the island and when I travel. If you'd like aerial photos of your home, your business or your trip, I can fly for you.",
    verVuelos: 'See the flights',
  },
  cuaderno: {
    titulo: 'Flight log',
    intro: 'Every photo carries the place, the date, the height and the camera angle. Tap one to see it in full.',
    vuelos: (n: number) => `${n} ${n === 1 ? 'flight' : 'flights'}`,
    paises: (n: number) => `${n} ${n === 1 ? 'country' : 'countries'}`,
    ejemplo: 'Sample illustrations while I prepare the real photos',
    ampliar: 'enlarge',
  },
  visor: {
    cerrar: 'Close',
    anterior: 'Previous photo',
    siguiente: 'Next photo',
    fecha: 'Date',
    altura: 'Height',
    latitud: 'Latitude',
    longitud: 'Longitude',
    pedir: 'Ask about this photo',
    de: 'of',
  },
  ruta: {
    titulo: 'The route',
    intro: 'Keep scrolling: the drone flies from one photo to the next, in the order I took them.',
    tramo: 'Leg',
    salida: 'Start',
    lineaRecta: 'as the crow flies',
    total: 'Total distance',
    proyeccion: 'Natural Earth projection · 15° graticule',
    coordenadas: 'Coordinates rounded to the minute',
    descripcion: (n: number) => `World map with ${n} flights joined by a route. The list gives the details.`,
    lista: 'Flights in chronological order',
  },
  encargos: {
    titulo: 'Aerial photos to order',
    intro:
      "If you like how a place looks from up here, I can fly for you. I work in Menorca and Barcelona; if it's somewhere else, tell me about it.",
    servicios: [
      {
        motivo: 'negocio',
        titulo: 'For your business',
        texto:
          'Holiday rentals and hotels, restaurants, kayak and boat companies, estate agents. Photos that show the place and what surrounds it: the cove, the village, the way in.',
        accion: 'Ask for a quote',
      },
      {
        motivo: 'sesion',
        titulo: 'For you',
        texto:
          'A session in a cove, paddling a kayak or aboard a boat: a group trip, an anniversary, a proposal. Photos of you with the whole landscape around you.',
        accion: 'Suggest a session',
      },
      {
        motivo: 'copia',
        titulo: 'Prints and licences',
        texto:
          'Any photo from the log, printed for your wall or licensed for your website, magazine or campaign. I send the full-resolution file with the terms in writing.',
        accion: 'Ask about a photo',
      },
    ],
    pasosTitulo: 'Commission checklist',
    pasos: [
      'You tell me what you want photographed, where and what for.',
      'I check the airspace, local permissions and the forecast, and send you a quote.',
      'We fly on the day and at the hour with the best light.',
      'I deliver the edited photos, ready to use.',
    ],
  },
  quien: {
    titulo: 'Who flies',
    bio: [
      "I'm Francesc, and I'm from Menorca. I grew up on an island where the sea is everywhere, and the way I found to get to know it was by paddling.",
      'By kayak I could slip into caves you can only see from the water and reach coves with no path down to them. From below, the coast is a wall of rock: I saw every detail, but never the whole pattern.',
      'Now I live in Barcelona and fly a drone that fits in the palm of my hand. I look for the same thing on the island and on every trip: the moment a landscape falls into order when you look at it from above.',
      'Before take-off I check the local rules, the light and the wind. What you see here comes from those flights, edited by hand.',
    ],
    equipo: [
      { etiqueta: 'Drone', valor: 'DJI Lito 1' },
      { etiqueta: 'Sensor', valor: '1/2-inch CMOS' },
      { etiqueta: 'Photo', valor: 'Up to 48 MP' },
      { etiqueta: 'Weight', valor: 'Under 249 g' },
      { etiqueta: 'Base', valor: 'Menorca and Barcelona' },
    ],
    mapa: {
      descripcion:
        'Map of Menorca showing the shallow water along its coast, Ciutadella and Maó, and an arrow pointing to Barcelona.',
      fuente: 'Coastline © OpenStreetMap contributors (ODbL)',
    },
  },
  contacto: {
    aterrizaje: 'Landing',
    suelo: 'Sea level',
    titulo: 'Get in touch.',
    intro: "Tell me which photo you're interested in or what you'd like photographed from the air. I'll reply by email.",
    correo: 'Email',
    nuevaPestana: '(opens in a new tab)',
    nombre: 'Name',
    email: 'Email address',
    motivo: 'What you need',
    foto: 'Reference photo',
    opcional: '(optional)',
    fotoEjemplo: 'E.g. Flight 004',
    mensaje: 'Message',
    mensajeEjemplo: "Location and dates for the session, how you'll use the photos, print size…",
    trampa: 'Leave this field empty',
    motivos: {
      negocio: 'Photos for my business',
      sesion: 'A session for me',
      copia: 'A print or a licence',
      otro: 'Something else',
    },
    enviar: 'Send message',
    abrirCorreo: 'Open my email with the message',
    estados: {
      enviando: 'Sending…',
      enviado: "Message sent. I'll reply to the address you gave.",
      correoAbierto: 'Your email app has opened with the message ready. Check it and send it from there.',
      error: "The message couldn't be sent. Check your connection and try again, or email me at {email}.",
    },
  },
  pie: {
    hecho: 'Photos taken with a DJI Lito 1',
    volver: 'Back to take-off',
  },
  e404: {
    meta: 'Page not found',
    aviso: 'Error 404 · Signal lost',
    titulo: "This page doesn't exist.",
    texto: 'The link may be mistyped, or the page may have moved.',
    volver: 'Back to the home page',
  },
};

export const textos: Record<Idioma, Textos> = { es, ca, en };
