
// ==============================
// MATI SHARED NAVIGATION
// ==============================

(function () {

    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");

    // Stop if navigation elements are unavailable
    if (!navToggle || !navLinks) {
        return;
    }

    // Toggle mobile navigation
    navToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        navToggle.setAttribute("aria-expanded", isOpen);

        navToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        navToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after selecting a link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            navToggle.setAttribute("aria-expanded", "false");

            navToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            navToggle.textContent = "☰";

        });

    });

})();
