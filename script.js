
/* =========================================
   ANIMATION DU HEADER
   Disparition au défilement vers le bas
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const header = document.querySelector(".header-bar");

    if (!header) return;

    function gererHeader() {

        const positionScroll = window.scrollY ||
            document.documentElement.scrollTop;

        if (positionScroll > 50) {
            header.classList.add("header-hidden");
        } else {
            header.classList.remove("header-hidden");
        }

    }

    window.addEventListener("scroll", gererHeader, {
        passive: true
    });

    // Vérification au chargement
    gererHeader();

});
