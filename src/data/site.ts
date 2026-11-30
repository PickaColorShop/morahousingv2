import type { Lang } from '@/i18n/routes';

/**
 * Company facts. Everything here is verified from morahousing.com unless marked TODO(client).
 * Search the project for "TODO(client)" to find every value still pending.
 */
export const company = {
  legalName: 'Mora Housing Management, Inc.',
  shortName: 'Mora Housing',
  url: 'https://morahousing.com',
  email: 'mhm@morahousing.com',
  phone: '(787) 793-8181',
  phoneE164: '+17877938181',
  fax: '(787) 793-8092',
  address: {
    street: '300 Avenida Felisa Rincón, Las Vistas Shopping Village, Suite #2',
    line1: '300 Avenida Felisa Rincón',
    line2: 'Las Vistas Shopping Village, Suite #2',
    city: 'San Juan',
    region: 'PR',
    postalCode: '00926',
    country: 'US',
  },
  geo: { lat: 18.3753, lng: -66.0646 }, // TODO(client): confirm exact office coordinates
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Las+Vistas+Shopping+Village+300+Avenida+Felisa+Rinc%C3%B3n+San+Juan+PR+00926',
  mapsEmbed: 'https://www.google.com/maps?q=Las+Vistas+Shopping+Village,+300+Avenida+Felisa+Rinc%C3%B3n,+San+Juan,+PR+00926&output=embed',
  yearsExperience: '25+',
  foundingYear: null as number | null, // TODO(client): year founded
  hours: {
    en: 'Monday–Friday, [8:00 a.m.–5:00 p.m.]', // TODO(client): office hours
    es: 'Lunes a viernes, [8:00 a.m.–5:00 p.m.]',
  },
  openingHoursSpec: null as null | { days: string[]; opens: string; closes: string }, // TODO(client): fill to add hours to JSON-LD
  sameAs: [] as string[], // TODO(client): social profiles (LinkedIn, Facebook…)
};

export type Localized<T = string> = Record<Lang, T>;

export type Service = {
  id: string;
  anchor: Localized;
  number: string;
  icon: 'operations' | 'accounting' | 'maintenance' | 'contracts' | 'staffing' | 'compliance' | 'development';
  title: Localized;
  short: Localized;
  intro: Localized;
  includes: Localized<string[]>;
  benefit: Localized;
};

export const services: Service[] = [
  {
    id: 'operations', number: '01', icon: 'operations',
    anchor: { en: 'operations', es: 'operaciones' },
    title: { en: 'Operations', es: 'Operaciones' },
    short: { en: 'Day-to-day management built around your objectives as an owner.', es: 'Administración diaria enfocada en tus objetivos como dueño.' },
    intro: {
      en: 'We run each property to the goals you set — occupancy, resident satisfaction, asset preservation and long-term value — and we keep you informed at every step.',
      es: 'Operamos cada propiedad según las metas que tú defines —ocupación, satisfacción de los residentes, conservación del activo y valor a largo plazo— y te mantenemos informado en cada paso.',
    },
    includes: {
      en: ['Leasing, occupancy and resident relations', 'Rent collection and delinquency follow-up', 'Operating budgets aligned with owner objectives', 'Regular reporting to owners and partners'],
      es: ['Arrendamiento, ocupación y relación con los residentes', 'Cobro de renta y seguimiento de morosidad', 'Presupuestos operacionales alineados con los objetivos del dueño', 'Informes periódicos a dueños y socios'],
    },
    benefit: { en: 'Stable operations and fewer surprises.', es: 'Operaciones estables y menos sorpresas.' },
  },
  {
    id: 'accounting', number: '02', icon: 'accounting',
    anchor: { en: 'accounting', es: 'contabilidad' },
    title: { en: 'Accounting', es: 'Contabilidad' },
    short: { en: 'Full accrual G/L accounting and a fully auditable system of books.', es: 'Contabilidad por acumulación y libros completamente auditables.' },
    intro: {
      en: 'Professional property accounting with full accrual general ledger and a fully auditable system of books and records — ready for owners, investors, lenders and agencies.',
      es: 'Contabilidad profesional de propiedades con mayor general por acumulación y un sistema de libros y récords completamente auditable, listo para dueños, inversionistas, prestamistas y agencias.',
    },
    includes: {
      en: ['Full accrual general ledger (G/L)', 'Fully auditable books and records', 'Accounts payable and receivable', 'Financial statements for owners and audits'],
      es: ['Mayor general (G/L) por acumulación', 'Libros y récords completamente auditables', 'Cuentas por pagar y por cobrar', 'Estados financieros para dueños y auditorías'],
    },
    benefit: { en: 'Clean books that stand up to any review.', es: 'Libros en orden que resisten cualquier revisión.' },
  },
  {
    id: 'maintenance', number: '03', icon: 'maintenance',
    anchor: { en: 'maintenance', es: 'mantenimiento' },
    title: { en: 'Maintenance & construction management', es: 'Mantenimiento y gerencia de construcción' },
    short: { en: 'Inspections, preventive maintenance and emergency response.', es: 'Inspecciones, mantenimiento preventivo y respuesta a emergencias.' },
    intro: {
      en: 'We protect the physical asset with unit and property inspections, preventive maintenance and emergency maintenance — and we manage construction and rehabilitation work from scope to close-out.',
      es: 'Protegemos el activo físico con inspecciones de unidades y propiedades, mantenimiento preventivo y de emergencia, y gerenciamos obras de construcción y rehabilitación desde el alcance hasta el cierre.',
    },
    includes: {
      en: ['Unit and property inspections', 'Preventive maintenance programs', 'Emergency maintenance response', 'Construction and rehabilitation management'],
      es: ['Inspecciones de unidades y propiedades', 'Programas de mantenimiento preventivo', 'Respuesta a mantenimiento de emergencia', 'Gerencia de construcción y rehabilitación'],
    },
    benefit: { en: 'Well-kept homes and protected long-term value.', es: 'Hogares bien cuidados y valor protegido a largo plazo.' },
  },
  {
    id: 'contracts', number: '04', icon: 'contracts',
    anchor: { en: 'contract-administration', es: 'administracion-de-contratos' },
    title: { en: 'Contract administration', es: 'Administración de contratos' },
    short: { en: 'Scopes of work, bid analysis, implementation and contractor requirements.', es: 'Alcances de trabajo, análisis de propuestas, implementación y requisitos de contratistas.' },
    intro: {
      en: 'From writing the scope of work to analyzing bids, overseeing implementation and enforcing contractor requirements, we make sure every contract delivers what it promised.',
      es: 'Desde redactar el alcance de trabajo hasta analizar propuestas, supervisar la ejecución y hacer cumplir los requisitos de los contratistas, nos aseguramos de que cada contrato cumpla lo prometido.',
    },
    includes: {
      en: ['Scope of work preparation', 'Bid analysis and contractor selection', 'Implementation oversight', 'Contractor requirements and compliance'],
      es: ['Preparación del alcance de trabajo', 'Análisis de propuestas y selección de contratistas', 'Supervisión de la ejecución', 'Requisitos y cumplimiento de contratistas'],
    },
    benefit: { en: 'Fair bids, documented decisions, work done right.', es: 'Propuestas justas, decisiones documentadas y trabajo bien hecho.' },
  },
  {
    id: 'staffing', number: '05', icon: 'staffing',
    anchor: { en: 'staffing', es: 'personal' },
    title: { en: 'Staffing', es: 'Recursos humanos' },
    short: { en: 'Hiring, training, staff development, payroll and benefits.', es: 'Reclutamiento, adiestramiento, desarrollo, nómina y beneficios.' },
    intro: {
      en: 'Great properties need great on-site teams. We handle comprehensive hiring, training and staff development, as well as payroll and benefits administration.',
      es: 'Las buenas propiedades necesitan buenos equipos en sitio. Nos encargamos del reclutamiento, adiestramiento y desarrollo del personal, además de la nómina y los beneficios.',
    },
    includes: {
      en: ['Comprehensive hiring', 'Training and staff development', 'Payroll administration', 'Benefits administration'],
      es: ['Reclutamiento completo', 'Adiestramiento y desarrollo del personal', 'Administración de nómina', 'Administración de beneficios'],
    },
    benefit: { en: 'Trained people who know the rules.', es: 'Personal adiestrado que conoce las reglas.' },
  },
  {
    id: 'compliance', number: '06', icon: 'compliance',
    anchor: { en: 'compliance', es: 'cumplimiento' },
    title: { en: 'Compliance', es: 'Cumplimiento' },
    short: { en: 'State and federal compliance as it applies to each property.', es: 'Cumplimiento estatal y federal según aplique a cada propiedad.' },
    intro: {
      en: 'Affordable housing lives and dies by compliance. Our team works across Low Income Housing Tax Credits and the full range of HUD programs, and is fully committed to local, state and federal Fair Housing laws.',
      es: 'En la vivienda asequible, el cumplimiento lo es todo. Nuestro equipo domina el programa de Créditos Contributivos para Vivienda de Bajos Ingresos (LIHTC) y toda la gama de programas de HUD, y está totalmente comprometido con las leyes de Vivienda Justa locales, estatales y federales.',
    },
    includes: {
      en: ['Low Income Housing Tax Credit (LIHTC) compliance', 'HUD program requirements', 'Fair Housing compliance', 'State and local regulatory requirements'],
      es: ['Cumplimiento del programa LIHTC', 'Requisitos de los programas de HUD', 'Cumplimiento de Vivienda Justa (Fair Housing)', 'Requisitos reglamentarios estatales y locales'],
    },
    benefit: { en: 'Properties that stay in good standing.', es: 'Propiedades que se mantienen en regla.' },
  },
  {
    id: 'development', number: '07', icon: 'development',
    anchor: { en: 'development', es: 'desarrollo' },
    title: { en: 'Development', es: 'Desarrollo' },
    short: { en: 'Every component of affordable housing development, from financing to occupancy.', es: 'Todos los componentes del desarrollo de vivienda asequible, desde el financiamiento hasta la ocupación.' },
    intro: {
      en: 'We support all components in the development process of affordable housing — from financing to occupancy — so new and rehabilitated communities open ready to operate and to comply.',
      es: 'Apoyamos todos los componentes del proceso de desarrollo de vivienda asequible —desde el financiamiento hasta la ocupación— para que las comunidades nuevas o rehabilitadas abran listas para operar y cumplir.',
    },
    includes: {
      en: ['Financing stage support', 'Pre-development and construction coordination', 'Lease-up and initial occupancy', 'Operational readiness from day one'],
      es: ['Apoyo en la etapa de financiamiento', 'Coordinación de pre-desarrollo y construcción', 'Arrendamiento inicial y ocupación', 'Preparación operacional desde el primer día'],
    },
    benefit: { en: 'A smooth path from groundbreaking to full occupancy.', es: 'Un camino ordenado desde la primera piedra hasta la ocupación total.' },
  },
];

export const propertyTypes: Localized<string[]> = {
  en: ['Conventional multifamily', 'Subsidized multifamily', 'Office', 'Retail', 'Other commercial'],
  es: ['Multifamiliar convencional', 'Multifamiliar subsidiado', 'Oficinas', 'Comercios (retail)', 'Otras propiedades comerciales'],
};

export type Credential = {
  id: string;
  abbr: string;
  name: Localized;
  kind: 'affiliation' | 'certification' | 'government';
  badge: Localized;
  description: Localized;
  url?: string;
  urlLabel?: Localized;
  note?: Localized;
};

export const credentials: Credential[] = [
  {
    id: 'nahma', abbr: 'NAHMA', kind: 'affiliation',
    name: { en: 'National Affordable Housing Management Association', es: 'National Affordable Housing Management Association' },
    badge: { en: 'Professional affiliation', es: 'Afiliación profesional' },
    description: { en: 'The national association for professionals who manage affordable and HUD-assisted housing. Its standards and training shape how the industry operates.', es: 'La asociación nacional de profesionales que administran vivienda asequible y asistida por HUD. Sus estándares y adiestramientos guían a la industria.' },
    url: 'https://www.nahma.org/', urlLabel: { en: 'Visit nahma.org', es: 'Visitar nahma.org' },
  },
  {
    id: 'sahma', abbr: 'SAHMA', kind: 'affiliation',
    name: { en: 'Southeastern Affordable Housing Management Association', es: 'Southeastern Affordable Housing Management Association' },
    badge: { en: 'Professional affiliation', es: 'Afiliación profesional' },
    description: { en: 'The regional membership association for owners and managers of affordable multifamily housing in the Southeast, including Puerto Rico.', es: 'La asociación regional de dueños y administradores de vivienda multifamiliar asequible del Sureste, incluido Puerto Rico.' },
    url: 'https://www.sahma.org/', urlLabel: { en: 'Visit sahma.org', es: 'Visitar sahma.org' },
  },
  {
    id: 'nlha', abbr: 'NLHA', kind: 'affiliation',
    name: { en: 'National Leased Housing Association', es: 'National Leased Housing Association' },
    badge: { en: 'Professional affiliation', es: 'Afiliación profesional' },
    description: { en: 'A national organization that advocates for affordable multifamily rental housing and keeps its members current on federal housing policy.', es: 'Una organización nacional que aboga por la vivienda multifamiliar de alquiler asequible y mantiene a sus miembros al día en política federal de vivienda.' },
    url: 'https://www.hudnlha.com/', urlLabel: { en: 'Visit hudnlha.com', es: 'Visitar hudnlha.com' },
  },
  {
    id: 'nchm', abbr: 'NCHM', kind: 'affiliation',
    name: { en: 'National Center for Housing Management', es: 'National Center for Housing Management' },
    badge: { en: 'Training & certification', es: 'Adiestramiento y certificación' },
    description: { en: 'A non-profit that provides training and professional certification for the housing management industry.', es: 'Una organización sin fines de lucro que ofrece adiestramiento y certificación profesional a la industria de administración de vivienda.' },
    url: 'https://www.nchm.org/', urlLabel: { en: 'Visit nchm.org', es: 'Visitar nchm.org' },
  },
  {
    id: 'nhp', abbr: 'NHP', kind: 'affiliation',
    name: { en: 'National Corporation for Housing Partnerships', es: 'National Corporation for Housing Partnerships' },
    badge: { en: 'Professional affiliation', es: 'Afiliación profesional' },
    description: { en: 'A national organization dedicated to affordable housing partnerships.', es: 'Una organización nacional dedicada a las alianzas de vivienda asequible.' },
    note: { en: 'Affiliation details pending confirmation.', es: 'Detalles de la afiliación pendientes de confirmar.' }, // TODO(client)
  },
  {
    id: 'epa', abbr: 'EPA', kind: 'certification',
    name: { en: 'Lead-Safe EPA Certified Firm', es: 'Firma certificada Lead-Safe de la EPA' },
    badge: { en: 'Certified firm', es: 'Firma certificada' },
    description: { en: 'Certified under the EPA Renovation, Repair and Painting (RRP) Rule, which requires lead-safe work practices on projects that disturb paint in pre-1978 homes.', es: 'Certificada bajo la Regla de Renovación, Reparación y Pintura (RRP) de la EPA, que exige prácticas seguras ante el plomo en trabajos que alteran pintura en viviendas construidas antes de 1978.' },
    url: 'https://www.epa.gov/lead/renovation-repair-and-painting-program', urlLabel: { en: 'About the EPA RRP program', es: 'Sobre el programa RRP de la EPA' },
    note: { en: 'Firm certification # [pending]', es: 'Certificación de firma núm. [pendiente]' }, // TODO(client)
  },
  {
    id: 'prpha', abbr: 'AVP', kind: 'government',
    name: { en: 'Public housing management agent', es: 'Agente administrador de vivienda pública' },
    badge: { en: 'Government partner', es: 'Socio del gobierno' },
    description: { en: 'Management agent for public housing developments of the Puerto Rico Public Housing Administration (PRPHA / AVP).', es: 'Agente administrador de residenciales públicos de la Administración de Vivienda Pública de Puerto Rico (AVP).' },
  },
  {
    id: 'prdoh', abbr: 'PRDOH', kind: 'government',
    name: { en: 'Construction management for disaster recovery', es: 'Gerencia de construcción para la recuperación' },
    badge: { en: 'Government partner', es: 'Socio del gobierno' },
    description: { en: 'Construction management services for the Puerto Rico Department of Housing under its CDBG-DR/MIT recovery programs.', es: 'Servicios de gerencia de construcción para el Departamento de la Vivienda de Puerto Rico bajo sus programas de recuperación CDBG-DR/MIT.' },
  },
];

export const programs: Localized<{ name: string; text: string }[]> = {
  en: [
    { name: 'LIHTC', text: 'Low Income Housing Tax Credit properties' },
    { name: 'HUD', text: 'The full range of HUD multifamily programs' },
    { name: 'Public housing', text: 'Management agent for PRPHA developments' },
    { name: 'CDBG-DR/MIT', text: 'Construction management for PRDOH recovery programs' },
  ],
  es: [
    { name: 'LIHTC', text: 'Propiedades con créditos contributivos para vivienda de bajos ingresos' },
    { name: 'HUD', text: 'Toda la gama de programas multifamiliares de HUD' },
    { name: 'Vivienda pública', text: 'Agente administrador de residenciales de la AVP' },
    { name: 'CDBG-DR/MIT', text: 'Gerencia de construcción para programas de recuperación del Departamento de la Vivienda' },
  ],
};

/** Leadership — TODO(client): replace placeholders with real names, titles, bios and photos. */
export const team: { name: string; title: Localized; bio: Localized; placeholder: boolean }[] = [
  { name: '[Name / Nombre]', title: { en: '[President]', es: '[Presidente(a)]' }, bio: { en: '[Short bio — 2 sentences.]', es: '[Biografía breve — 2 oraciones.]' }, placeholder: true },
  { name: '[Name / Nombre]', title: { en: '[Director of Operations]', es: '[Director(a) de Operaciones]' }, bio: { en: '[Short bio — 2 sentences.]', es: '[Biografía breve — 2 oraciones.]' }, placeholder: true },
  { name: '[Name / Nombre]', title: { en: '[Compliance Director]', es: '[Director(a) de Cumplimiento]' }, bio: { en: '[Short bio — 2 sentences.]', es: '[Biografía breve — 2 oraciones.]' }, placeholder: true },
];

/** Testimonials — TODO(client). The Home section only renders when there are 2+ real entries. */
export const testimonials: { quote: Localized; name: string; role: Localized }[] = [];
