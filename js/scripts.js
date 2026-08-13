document.addEventListener("DOMContentLoaded", function () {
    // Inicializa el carrusel de Bootstrap de forma segura.
    const carouselElement = document.querySelector("#carouselExampleIndicators");
    if (carouselElement) {
        new bootstrap.Carousel(carouselElement, {
            interval: 3000,
            wrap: true
        });
    }

    // Animaciones de entrada suaves (Fade-in) mediante IntersectionObserver.
    const secciones = document.querySelectorAll('.seccion-contenedor');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Una vez visible, deja de observarla para mejorar el rendimiento.
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // Se dispara apenas asoma un 15% en la pantalla.
            rootMargin: "0px 0px -50px 0px"
        });

        secciones.forEach(seccion => observer.observe(seccion));
    } else {
        // Por si el navegador es muy antiguo: muestra todo de inmediato.
        secciones.forEach(seccion => seccion.classList.add('visible'));
    }

    // Manejo interactivo del Formulario de Contacto.
    const formContacto = document.querySelector("#formContacto");
    const mensajeExito = document.querySelector("#mensajeExito");

    if (formContacto) {
        formContacto.addEventListener("submit", function (e) {
            e.preventDefault(); // Evita que la página se recargue.

            const btnEnviar = document.querySelector("#btnEnviar");

            // Valida que los campos requeridos no estén vacíos.
            if (!formContacto.checkValidity()) {
                formContacto.reportValidity();
                return;
            }

            // Cambia el estado del botón mientras "procesa".
            btnEnviar.disabled = true;
            btnEnviar.textContent = "Enviando...";

            // Simulación de envío fluido (1 segundo de carga para UX).
            setTimeout(() => {
                // Muestra la alerta verde de éxito.
                if (mensajeExito) {
                    mensajeExito.classList.remove("d-none");
                }

                // Limpia los campos del formulario.
                formContacto.reset();

                // Restaura el botón de envío.
                btnEnviar.disabled = false;
                btnEnviar.textContent = "Enviar Mensaje";

                // Oculta la alerta de éxito automáticamente a los 5 segundos.
                setTimeout(() => {
                    if (mensajeExito) {
                        mensajeExito.classList.add("d-none");
                    }
                }, 5000);
            }, 1000);
        });
    }
});