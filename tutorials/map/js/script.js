

// -------------------------------------------------------INDEX START-------------------------------------------------------------




document.querySelectorAll("[data-map-highlight]").forEach((link) => {
    const overlayId = link.dataset.mapHighlight;
    const overlay = document.getElementById(overlayId);

    if (!overlay) {
        throw new Error(`Map overlay "${overlayId}" was not found.`);
    }

    let pointerIsOver = false;
    let linkHasFocus = false;

    const updateVisibility = () => {
        overlay.classList.toggle("is-visible", pointerIsOver || linkHasFocus);
    };

    link.addEventListener("pointerenter", () => {
        pointerIsOver = true;
        updateVisibility();
    });

    link.addEventListener("pointerleave", () => {
        pointerIsOver = false;
        updateVisibility();
    });

    link.addEventListener("focus", () => {
        linkHasFocus = true;
        updateVisibility();
    });

    link.addEventListener("blur", () => {
        linkHasFocus = false;
        updateVisibility();
    });
});


// -------------------------------------------------- PAGES START ----------------------------------------------------------


