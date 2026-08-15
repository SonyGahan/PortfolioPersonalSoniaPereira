# 🚀 Landing Page Portfolio Personal — PFO1 Front End 2026

Repositorio correspondiente al Proyecto Final Obligatorio 1 (PFO1) de la materia **Desarrollo de Sistemas Web Front End (2026)** de la Tecnicatura Superior en Desarrollo de Software.

* **Estudiante / Autora:** Sonia Candela Pereira (@SonyGahan)
* **Perfil de GitHub enlazado:** [https://github.com/SonyGahan](https://github.com/SonyGahan)
* **URL de despliegue en Vercel:** [Sitio Web](https://portfolio-personal-sonia-pereira.vercel.app/)

---

## 📌 Descripción del Proyecto
Esta landing page profesional tiene como objetivo presentar mi perfil académico, trayectoria laboral, habilidades técnicas, certificaciones y una sección de contacto interactiva. Está construida desde cero aplicando HTML5 semántico, CSS3 nativo, tipografías externas y microinteracciones dinámicas.

---

## 📐 Decisiones de Diseño y Arquitectura Técnica

### 1. Estructura Semántica y Accesibilidad (WAI-ARIA)
* **Etiquetas Estructurales:** Implementación de etiquetas semánticas fundamentales (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<label>`, `<footer>`) para una lectura clara por motores de búsqueda y lectores de pantalla.
* **Roles ARIA e Identificadores:** Se incorporaron roles `role="navigation"`, `role="main"`, `role="contentinfo"`, junto con atributos `aria-label`, `aria-labelledby`, `aria-required` e imágenes con atributos `alt` descriptivos para maximizar la accesibilidad web.

### 2. Maquetación Híbrida: Flexbox + Grid Layout
* **CSS Grid Layout:** Utilizado en las secciones `.skills-grid` y `.cursos-grid` con la función `repeat(auto-fit, minmax(250px, 1fr))` para crear una adaptación fluida a cualquier ancho de pantalla sin romper la estética.
* **Flexbox:** Utilizado en los componentes de encabezado, tarjetas de cursos y pie de página para nivelar verticalmente los botones de acción (`margin-top: auto`) y garantizar una distribución simétrica de los logotipos institucionales.

### 3. Estilización y Tipografía Dinámica
* **Variables CSS (`:root`):** Definición de una paleta cromática profesional y personalizada mediante variables nativas para colores, tipografías e intervalos de fuentes.
* **Google Fonts:** Vinculación e integración de la familia tipográfica `Open Sans`.

### 4. Microinteracciones y Transiciones Custom
* **Animación `@keyframes`:** Cursor animado tipo terminal (`_`) en el logotipo de la barra de navegación.
* **IntersectionObserver API:** Animación de revelado progresivo (*fade-in*) de secciones mediante JavaScript nativo al hacer scroll.
* **Micro-efectos de elevación:** Efectos `hover` con transiciones suaves en las tarjetas interactivas de cursos y habilidades.

---

## 🤖 Declaración Transversal del Uso de Inteligencia Artificial (IA)

En cumplimiento con los requerimientos transversales de autoría y transparencia en el uso de IA de la consigna PFO1:

1. **Herramientas utilizadas y propósitos:**
   * **Gemini (Google):** Utilizado como asistente interactivo de desarrollo para revisar código semántico, auditar la accesibilidad ARIA, estructurar la respuesta del formulario y generar la plantilla del README.md.
2. **Tipo de Plan:**
   * Plan Gratuito.
3. **Experiencia Previa:**
   * Contaba con experiencia previa interactuando con modelos de lenguaje generativo para apoyo pedagógico y resolución de errores sintácticos en proyectos del ámbito académico.
4. **Criterio propio, revisión y adaptación:**
   * Todo el código sugerido por la IA fue auditado línea por línea, en algunos casos se incorporaron o tuvieron en cuenta las sugerencias de mejoras. Se adaptaron manualmente las clases CSS, la paleta de colores del archivo `style.css`, la jerarquía de los encabezados (`h1`-`h3`) y la lógica de alineación Flexbox para preservar la identidad estética preexistente del porfolio.
5. **Procesamiento de Imágenes:**
   * Se utilizaron imágenes de archivo personal (fotografía de perfil y fotografias de las secciones) editadas con Photoshop, logotipos oficiales institucionales de dominio público y banners genéricos ajustados mediante edición visual para optimizar su peso y proporción en el carrusel.

---

## 🚀 Guía de Despliegue en Vercel (General)
1. Ingresar a [Vercel.com](https://vercel.com/) e iniciar sesión con la cuenta de GitHub.
2. Seleccionar **"Add New Project"** e importar el repositorio público `PortfolioPersonalSoniaPereira`.
3. Mantener la configuración por defecto y hacer clic en **"Deploy"**.
4. Copiar la URL generada por Vercel e incorporarla en el archivo `README.md`.

---

## 📷 Capturas de Pantalla

A continuación se presentan diferentes pantallas del Sitio Web creado:

![Vista Principal](img/interfaz.JPG)

![Vista Experiencia Laboral](img/interfaz2.JPG)

![Vista Formación Académica](img/interfaz3.JPG)

![Vista Tecnologías y Herramientas](img/interfaz4.JPG)

---


## 💡 Contribuciones

Las contribuciones son bienvenidas. Si desea sugerir mejoras en el proyecto o agregar nuevas funcionalidades, siga estos pasos:

1. **Realizar un Fork** del repositorio.
2. Crear una nueva rama con una descripción clara:
   ```bash
   git checkout -b nueva-funcionalidad
   ```
3. Realizar los cambios y hacer un commit:
   ```bash
   git commit -m "Agrega nueva funcionalidad X"
   ```
4. Subir los cambios a su rama en el repositorio remoto:
   ```bash
   git push origin nueva-funcionalidad
   ```
5. Crear un **Pull Request** en este repositorio.

---

## 📬 Contacto

Si tiene alguna duda o sugerencia, puede contactarme a través de GitHub:

[GitHub: SonyGahan](https://github.com/SonyGahan)

---

## 📝 Licencia

Este proyecto está bajo la **Licencia MIT**. Consultar el archivo [LICENSE](LICENSE) para más detalles.

---

## 💻 Agradecimientos

Gracias por visitar mi repositorio y por el interés en este proyecto.

---

## ✒️ Autor

⌨️ Construido con ❤️ por Sonia Candela Pereira 😊