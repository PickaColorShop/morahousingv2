import type { Lang } from './routes';

/** Interface strings shared across pages. Page copy lives in each view (src/views). */
export const ui = {
  en: {
    skip: 'Skip to content',
    nav: { about: 'About', services: 'Services', certifications: 'Certifications', residents: 'Residents', resources: 'Resources', contact: 'Contact', faq: 'FAQ', careers: 'Careers', privacy: 'Privacy Policy', fairHousing: 'Fair Housing & Accessibility' },
    navLabel: 'Primary',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langLabel: 'Language',
    homeLabel: 'Mora Housing Management, Inc. — Home',
    cta: { proposal: 'Request a proposal', proposalLong: 'Request a management proposal', services: 'Explore services', contact: 'Contact us', call: 'Call (787) 793-8181', learnMore: 'Learn more', readArticle: 'Read article', allServices: 'View all services' },
    footer: {
      tagline: 'Full-service property management for affordable, subsidized and commercial properties in Puerto Rico — for more than 25 years.',
      company: 'Company', help: 'Help', office: 'Office',
      eho: 'Mora Housing Management, Inc. is pledged to the letter and spirit of U.S. policy for the achievement of equal housing opportunity throughout the nation. We do not discriminate on the basis of race, color, religion, sex, disability, familial status or national origin.',
      rights: 'All rights reserved.',
      fax: 'Fax',
    },
    langSuggest: { text: 'Esta página también está disponible en español.', action: 'Ver en español', dismiss: 'Cerrar' },
    breadcrumbHome: 'Home',
  },
  es: {
    skip: 'Saltar al contenido',
    nav: { about: 'Nosotros', services: 'Servicios', certifications: 'Certificaciones', residents: 'Residentes', resources: 'Recursos', contact: 'Contacto', faq: 'Preguntas frecuentes', careers: 'Empleos', privacy: 'Política de privacidad', fairHousing: 'Vivienda justa y accesibilidad' },
    navLabel: 'Principal',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    langLabel: 'Idioma',
    homeLabel: 'Mora Housing Management, Inc. — Inicio',
    cta: { proposal: 'Solicitar propuesta', proposalLong: 'Solicita una propuesta de administración', services: 'Ver servicios', contact: 'Contáctanos', call: 'Llama al (787) 793-8181', learnMore: 'Conoce más', readArticle: 'Leer artículo', allServices: 'Ver todos los servicios' },
    footer: {
      tagline: 'Administración de propiedades de servicio completo para vivienda asequible, subsidiada y comercial en Puerto Rico — por más de 25 años.',
      company: 'Empresa', help: 'Ayuda', office: 'Oficina',
      eho: 'Mora Housing Management, Inc. está comprometida con la letra y el espíritu de la política de los Estados Unidos para lograr la igualdad de oportunidades en la vivienda. No discriminamos por raza, color, religión, sexo, discapacidad, estado familiar ni origen nacional.',
      rights: 'Todos los derechos reservados.',
      fax: 'Fax',
    },
    langSuggest: { text: 'This page is also available in English.', action: 'View in English', dismiss: 'Close' },
    breadcrumbHome: 'Inicio',
  },
} as const;

export const useUi = (lang: Lang) => ui[lang];

/** Contact form copy (labels, validation and status messages). */
export const formText = {
  en: {
    profileLabel: 'I am a…',
    profiles: { owner: 'Property owner / developer', agency: 'Government agency', resident: 'Resident / applicant', other: 'Other' },
    residentNote: 'Looking for housing or have a question about your home? Our',
    residentNoteLink: 'Residents page',
    residentNoteEnd: 'answers the most common questions.',
    name: 'Full name', email: 'Email', phone: 'Phone', optional: '(optional)',
    company: 'Company / organization', propertyType: 'Property type', units: 'Number of units', location: 'Property location (municipality)',
    propertyTypes: ['Subsidized multifamily (HUD)', 'Low Income Housing Tax Credit (LIHTC)', 'Public housing', 'Conventional multifamily', 'Commercial, office or retail', 'Development project', 'Other / not sure'],
    selectPlaceholder: 'Select an option',
    propertyInterest: 'Property of interest (if any)',
    topic: 'Topic', topics: ['Housing application / availability', 'Question about my home', 'Reasonable accommodation request', 'Other'],
    message: 'How can we help?', messageResident: 'Your question',
    consent: 'I agree that Mora Housing may contact me about this request. See our',
    consentLink: 'Privacy Policy',
    submit: 'Send request', submitResident: 'Send question', sending: 'Sending…',
    response: 'We reply within [X] business day(s).', // TODO(client): confirm response time
    errors: { required: 'This field is required.', email: 'Enter a valid email address.', phone: 'Enter a valid phone number.', consent: 'Please accept to continue.', summary: 'Please review the highlighted fields.' },
    success: { title: 'Thank you — your request was sent.', body: 'Our team will contact you soon. If it’s urgent, call (787) 793-8181.' },
    failure: { title: 'We couldn’t send your message.', body: 'Please try again in a moment, or call us at (787) 793-8181.' },
    notConfigured: 'Form not configured: add your Web3Forms key to .env (see README).',
    subjectB2B: 'New management inquiry — morahousing.com',
    subjectResident: 'New resident / applicant question — morahousing.com',
    noProtected: 'Please don’t include sensitive personal information (such as Social Security numbers or medical details) in this form.',
  },
  es: {
    profileLabel: 'Soy…',
    profiles: { owner: 'Dueño o desarrollador', agency: 'Agencia de gobierno', resident: 'Residente o solicitante', other: 'Otro' },
    residentNote: '¿Buscas vivienda o tienes una pregunta sobre tu hogar? Nuestra',
    residentNoteLink: 'página de Residentes',
    residentNoteEnd: 'responde las preguntas más comunes.',
    name: 'Nombre completo', email: 'Correo electrónico', phone: 'Teléfono', optional: '(opcional)',
    company: 'Empresa u organización', propertyType: 'Tipo de propiedad', units: 'Número de unidades', location: 'Ubicación de la propiedad (municipio)',
    propertyTypes: ['Multifamiliar subsidiado (HUD)', 'Crédito contributivo LIHTC', 'Vivienda pública', 'Multifamiliar convencional', 'Comercial, oficinas o retail', 'Proyecto en desarrollo', 'Otro / no estoy seguro'],
    selectPlaceholder: 'Selecciona una opción',
    propertyInterest: 'Propiedad de interés (si aplica)',
    topic: 'Tema', topics: ['Solicitud de vivienda / disponibilidad', 'Pregunta sobre mi hogar', 'Solicitud de acomodo razonable', 'Otro'],
    message: '¿Cómo podemos ayudarte?', messageResident: 'Tu pregunta',
    consent: 'Acepto que Mora Housing me contacte sobre esta solicitud. Consulta nuestra',
    consentLink: 'Política de privacidad',
    submit: 'Enviar solicitud', submitResident: 'Enviar pregunta', sending: 'Enviando…',
    response: 'Respondemos en [X] día(s) laborable(s).', // TODO(client): confirmar tiempo de respuesta
    errors: { required: 'Este campo es obligatorio.', email: 'Escribe un correo electrónico válido.', phone: 'Escribe un número de teléfono válido.', consent: 'Debes aceptar para continuar.', summary: 'Revisa los campos marcados.' },
    success: { title: 'Gracias — recibimos tu solicitud.', body: 'Nuestro equipo te contactará pronto. Si es urgente, llama al (787) 793-8181.' },
    failure: { title: 'No pudimos enviar tu mensaje.', body: 'Inténtalo de nuevo en un momento o llámanos al (787) 793-8181.' },
    notConfigured: 'Formulario sin configurar: añade tu clave de Web3Forms en .env (ver README).',
    subjectB2B: 'Nueva consulta de administración — morahousing.com',
    subjectResident: 'Nueva pregunta de residente / solicitante — morahousing.com',
    noProtected: 'Por favor, no incluyas información personal sensible (como números de Seguro Social o información médica) en este formulario.',
  },
} as const;
