// ========================
// BIODENT - comun.js
// Funciones compartidas por todas las páginas:
// da funcionalidad a los enlaces del menú que aún no tienen
// una página propia (Especialistas, Sedes, Promociones).
// ========================

function mostrarToast(texto) {
    var existente = document.getElementById("toast-biodent");
    if (existente) existente.remove();

    var toast = document.createElement("div");
    toast.id = "toast-biodent";
    toast.className = "toast-biodent";
    toast.textContent = texto;
    document.body.appendChild(toast);

    setTimeout(function () {
        toast.classList.add("mostrar");
    }, 10);

    setTimeout(function () {
        toast.classList.remove("mostrar");
        setTimeout(function () {
            if (toast.parentNode) toast.remove();
        }, 400);
    }, 2600);
}

document.addEventListener("DOMContentLoaded", function () {
    // Enlaces del menú que todavía no tienen página propia (href="#")
    var enlacesPendientes = document.querySelectorAll(".menu a[href='#']");

    enlacesPendientes.forEach(function (enlace) {
        enlace.addEventListener("click", function (e) {
            e.preventDefault();
            mostrarToast("📋 \"" + enlace.textContent.trim() + "\" estará disponible muy pronto.");
        });
    });
});
