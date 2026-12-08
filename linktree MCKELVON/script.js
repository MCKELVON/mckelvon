
document.addEventListener("DOMContentLoaded", () => {

    const intro = document.getElementById("intro");
    const botones = document.querySelectorAll(".boton-red");

    // Duración de la introducción: 3 segundos
    const duracionIntro = 3000;

    // Esperar a que termine la intro
    setTimeout(() => {

        // Ocultar la pantalla de introducción
        intro.classList.add("ocultar");

        // Mostrar el contenido principal
        document.body.classList.add("intro-finalizada");

        // Animar los botones uno por uno
        botones.forEach((boton, indice) => {

            boton.style.opacity = "0";
            boton.style.transform = "translateY(20px)";

            setTimeout(() => {

                boton.style.transition = "all 0.6s ease";
                boton.style.opacity = "1";
                boton.style.transform = "translateY(0)";

            }, 300 + (indice * 150));

        });

    }, duracionIntro);

});
