
const header = document.querySelector(".header-bar");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header.classList.add("header-hidden");
        } else {
            header.classList.remove("header-hidden");
        }

    }, { passive: true });

}

