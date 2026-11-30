# Mora Housing — sitio web (EN / ES)

Sitio bilingüe de **Mora Housing Management, Inc.** construido con **Astro 5 + Tailwind CSS 4**. Genera HTML estático, se publica en **Vercel** desde GitHub y casi no carga JavaScript.

- 11 páginas × 2 idiomas, más los artículos de Recursos y una página 404 bilingüe.
- Inglés en `/` y español en `/es/`, con URLs traducidas.
- `hreflang`, canonical, Open Graph y JSON-LD en cada página.
- `sitemap.xml` con alternates por idioma y `robots.txt`.
- Formularios con **Web3Forms**: validación, estados de carga, mensajes de éxito/error sin recargar en el idioma activo y honeypot antispam.
- Lighthouse en local: 100 en Performance, Accessibility, Best Practices y SEO (Home EN, Contacto).

---

## 1. Puesta en marcha

```bash
npm install
npm run dev        # http://localhost:4321  (descarga las fotos la primera vez)
npm run build      # genera /dist
npm run preview    # sirve /dist en local
```

Se necesita Node 22 (fijado en `engines` para que Vercel no salte a versiones nuevas sin probar).

### Fotos

`scripts/fetch-images.mjs` descarga las 4 fotos de stock (Unsplash License, uso comercial libre) en `src/assets/photos/`. Corre solo antes de `dev` y `build`.

👉 **Después del primer `npm run dev`, haz commit de `src/assets/photos/`.** Así el sitio no depende de Unsplash para compilar.

Cuando el cliente entregue fotos reales, reemplaza los archivos manteniendo el mismo nombre:

| Archivo | Dónde se usa |
|---|---|
| `hero-apartments.jpg` | Hero del Home |
| `residential-midrise.jpg` | Tarjeta "Operaciones", Servicios, Residentes |
| `residential-blocks.jpg` | Tarjeta "Cumplimiento", Servicios |
| `residential-palms.jpg` | Nosotros |

Astro genera automáticamente las versiones AVIF/WebP y los tamaños responsive.

---

## 2. Formularios (Web3Forms) — dónde pegar las API keys

1. Crea una cuenta en <https://web3forms.com> y genera **una access key por cada buzón**:
   - **B2B**: dueños, desarrolladores, agencias y consultas generales.
   - **Residentes**: residentes y solicitantes.
2. Copia `.env.example` a `.env` y pega las keys:
   ```
   PUBLIC_WEB3FORMS_KEY_B2B=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   PUBLIC_WEB3FORMS_KEY_RESIDENTS=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   ```
3. En **Vercel → Project → Settings → Environment Variables**, añade las mismas dos variables y vuelve a desplegar.

Las keys de Web3Forms están hechas para usarse en el navegador: solo permiten enviar al correo con el que se registraron. Sin keys, el formulario muestra un aviso de "no configurado".

El formulario de Contacto cambia de campos y de buzón según el perfil elegido ("Soy…"). La página de Residentes usa la versión corta. Si un CTA enlaza a `/contact/?interest=Compliance`, ese servicio llega como campo `service_of_interest`.

---

## 3. Despliegue en Vercel desde GitHub

1. Crea el repositorio en GitHub y sube el proyecto:
   ```bash
   git init && git add . && git commit -m "Mora Housing website"
   git branch -M main
   git remote add origin git@github.com:<tu-org>/mora-housing-web.git
   git push -u origin main
   ```
2. En Vercel: **Add New → Project → Import** el repo. Detecta Astro solo; `vercel.json` ya fija el build (`npm run build`) y la salida (`dist`).
3. Añade las variables de entorno del paso 2.
4. **Domains:** agrega `morahousing.com` y `www.morahousing.com` (redirige www → apex) y apunta el DNS según indique Vercel.
5. Después del cambio de DNS:
   - Envía `https://morahousing.com/sitemap.xml` en **Google Search Console**.
   - Verifica las dos versiones de idioma con la inspección de URL.

`vercel.json` incluye redirects 301 de las URLs viejas de WordPress (`/author/mora/` → `/about/`), caché inmutable para `/_astro/*` y cabeceras de seguridad.

---

## 4. Estructura

```
├─ public/                 favicon, apple-touch-icon, /brand (logo PNG original), /og (imágenes sociales EN/ES)
├─ scripts/fetch-images.mjs
├─ src/
│  ├─ assets/brand/        logo en SVG (calco verificado del PNG original)
│  ├─ assets/photos/       fotografías (las descarga el script)
│  ├─ components/          Nav, Footer, LangToggle, Logo, Button, ContactForm, Accordion, cards…
│  ├─ content/articles/    artículos de Recursos, uno por idioma (en/, es/)
│  ├─ data/site.ts         datos de la empresa, servicios, credenciales, equipo, testimonios
│  ├─ i18n/routes.ts       ★ mapa de URLs EN ↔ ES (fuente única de verdad)
│  ├─ i18n/ui.ts           textos de interfaz y del formulario
│  ├─ layouts/BaseLayout   <head> SEO, hreflang, JSON-LD, preferencia de idioma
│  ├─ pages/               archivos mínimos por URL (EN en raíz, ES en /es)
│  ├─ views/               el contenido de cada página, con su copy EN y ES juntos
│  └─ styles/global.css    tokens del sistema de diseño (@theme de Tailwind)
```

### Tareas frecuentes

- **Editar textos de una página:** abre `src/views/<Página>.astro`. El copy EN y ES está en el objeto `c` al inicio del archivo.
- **Datos de la empresa, servicios y credenciales:** `src/data/site.ts`.
- **Nueva página:**
  1. Añade la entrada en `src/i18n/routes.ts`.
  2. Crea la vista en `src/views/`.
  3. Crea dos archivos mínimos en `src/pages/` y `src/pages/es/`.

  El sitemap, el toggle de idioma y los `hreflang` se actualizan solos.
- **Nuevo artículo:**
  1. Crea `src/content/articles/en/<slug>.md` y `src/content/articles/es/<slug>.md` con el mismo `translationKey`.
  2. El nombre del archivo es la URL.
  3. Usa `draft: true` para ocultar un artículo.
- **Testimonios:** añádelos en `testimonials` (`src/data/site.ts`). La sección del Home aparece sola cuando hay 2 o más.

---

## 5. Pendiente del cliente — buscar `TODO(client)`

```bash
grep -rn "TODO(client)" src
```

- [ ] Unidades y propiedades administradas (`[N]` en Home y Nosotros)
- [ ] Liderazgo: nombres, cargos, bios y fotos (`team` en `site.ts`)
- [ ] Horario de oficina y tiempo de respuesta (`company.hours`, `formText.response`)
- [ ] Año de fundación, redes sociales y coordenadas exactas de la oficina
- [ ] Número de certificación de firma EPA Lead-Safe; confirmar la afiliación con NHP
- [ ] 2–3 testimonios reales
- [ ] Validar los pasos del proceso ("Cómo trabajamos"), la misión y los valores
- [ ] Correo de empleos (hoy usa mhm@morahousing.com)
- [ ] Revisión legal de la Política de privacidad
- [ ] Fotos reales de propiedades y del equipo
- [ ] Logos oficiales de las asociaciones, solo con su permiso (hoy se muestran siglas)

**Nota sobre afiliaciones:** el sitio anterior decía "National *Assisted* Housing Management Association" y "Southern *Assisted* Housing Management Association". Hoy se llaman **National Affordable Housing Management Association (NAHMA)** y **Southeastern Affordable Housing Management Association (SAHMA)**, y así aparecen en el sitio. "Leed-Safe" se corrigió a **Lead-Safe**.

---

## 6. Créditos

- **Iconos:** estilo y trazos basados en [Lucide](https://lucide.dev) (ISC).
- **Fuentes:** Outfit e Inter (SIL Open Font License), alojadas en el propio sitio vía Fontsource.
- **Fotos:** [Unsplash](https://unsplash.com) (Unsplash License). Las URLs de origen están en `scripts/fetch-images.mjs`.
