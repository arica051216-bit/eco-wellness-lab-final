// ECO Wellness Lab
// Funciones de interactividad de la página

document.addEventListener("DOMContentLoaded", () => {

    console.log("Bienvenido a ECO Wellness Lab 🌿");

    // Menú de navegación
    const menu = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");

    if (menu && nav) {
        menu.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }

});