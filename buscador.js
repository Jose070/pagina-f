// ========================
// BIODENT - buscador.js
// Búsqueda dentro de la página
// ========================

// Mapa de palabras clave → sección destino + texto resaltado
var indice = [
    { palabras: ["restauracion", "restauraciones", "dientes", "resina", "porcelana", "corona"],
      seccion: "servicios", texto: "Restauraciones Dentales" },
    { palabras: ["profilaxis", "limpieza", "sarro", "placa", "caries", "fluor"],
      seccion: "servicios", texto: "Profilaxis y Limpieza" },
    { palabras: ["blanqueamiento", "blanco", "blancos", "led", "tonos"],
      seccion: "servicios", texto: "Blanqueamiento Dental" },
    { palabras: ["ortodoncia", "brackets", "alineadores", "invisibles", "posicion"],
      seccion: "servicios", texto: "Ortodoncia" },
    { palabras: ["endodoncia", "conductos", "infeccion", "nervio", "dolor"],
      seccion: "servicios", texto: "Endodoncia" },
    { palabras: ["implante", "implantes", "titanio", "perdido", "perdidos"],
      seccion: "servicios", texto: "Implantes Dentales" },
    { palabras: ["exodoncia", "extraccion", "extracciones", "muela", "muelas", "juicio"],
      seccion: "servicios", texto: "Exodoncia" },
    { palabras: ["mision", "mision"],
      seccion: "mision", texto: "Nuestra Misión" },
    { palabras: ["vision", "visión"],
      seccion: "vision", texto: "Nuestra Visión" },
    { palabras: ["contacto", "facebook", "tiktok", "instagram", "twitter", "redes", "social"],
      seccion: "contacto", texto: "Contacto y Redes Sociales" },
    { palabras: ["cita", "citas", "reserva", "reservar", "agendar"],
      seccion: "citas-link", texto: "Reservar Cita" },
    { palabras: ["servicios", "tratamiento", "tratamientos"],
      seccion: "servicios-link", texto: "Servicios" }
];

// Normalizar texto (quitar tildes y pasar a minúsculas)
function normalizar(texto) {
    return texto.toLowerCase()
        .replace(/á/g, "a").replace(/é/g, "e")
        .replace(/í/g, "i").replace(/ó/g, "o")
        .replace(/ú/g, "u").replace(/ñ/g, "n");
}

// Función principal de búsqueda
function buscar() {
    var input = document.querySelector(".buscador input");
    var termino = normalizar(input.value.trim());

    if (termino === "") {
        mostrarMensajeBuscador("Por favor escribe algo para buscar.", "error");
        return;
    }

    var encontrado = null;

    for (var i = 0; i < indice.length; i++) {
        for (var j = 0; j < indice[i].palabras.length; j++) {
            if (termino.indexOf(indice[i].palabras[j]) !== -1 ||
                indice[i].palabras[j].indexOf(termino) !== -1) {
                encontrado = indice[i];
                break;
            }
        }
        if (encontrado) break;
    }

    if (!encontrado) {
        mostrarMensajeBuscador("No se encontraron resultados para \"" + input.value + "\".", "error");
        return;
    }

    // Casos especiales: abrir otra página
    if (encontrado.seccion === "citas-link") {
        mostrarMensajeBuscador("Abriendo página de citas...", "ok");
        setTimeout(function() { window.open("citas.html", "_blank"); }, 800);
        return;
    }
    if (encontrado.seccion === "servicios-link") {
        mostrarMensajeBuscador("Abriendo página de servicios...", "ok");
        setTimeout(function() { window.open("servicios.html", "_blank"); }, 800);
        return;
    }

    // Buscar el elemento en la página
    var destino = null;

    if (encontrado.seccion === "servicios") {
        // Buscar dentro de los artículos de la galería
        var articulos = document.querySelectorAll(".tarjeta-flex h3");
        for (var k = 0; k < articulos.length; k++) {
            if (normalizar(articulos[k].textContent).indexOf(termino) !== -1 ||
                termino.indexOf(normalizar(articulos[k].textContent)) !== -1) {
                destino = articulos[k].closest(".tarjeta-flex");
                break;
            }
        }
        // Si no encontró tarjeta específica, ir a la galería completa
        if (!destino) destino = document.querySelector(".galeria");
    }
    else if (encontrado.seccion === "mision") {
        var mvs = document.querySelectorAll(".tarjeta-mv h3");
        for (var m = 0; m < mvs.length; m++) {
            if (normalizar(mvs[m].textContent).indexOf("mision") !== -1 ||
                normalizar(mvs[m].textContent).indexOf("visión") !== -1) {
                destino = mvs[m].closest(".tarjeta-mv");
                break;
            }
        }
    }
    else if (encontrado.seccion === "vision") {
        var vvs = document.querySelectorAll(".tarjeta-mv h3");
        for (var v = 0; v < vvs.length; v++) {
            if (normalizar(vvs[v].textContent).indexOf("vision") !== -1 ||
                normalizar(vvs[v].textContent).indexOf("visión") !== -1) {
                destino = vvs[v].closest(".tarjeta-mv");
                break;
            }
        }
    }
    else if (encontrado.seccion === "contacto") {
        destino = document.getElementById("contacto");
    }

    if (!destino) {
        mostrarMensajeBuscador("No se encontró la sección en esta página.", "error");
        return;
    }

    // Hacer scroll suave al elemento
    destino.scrollIntoView({ behavior: "smooth", block: "center" });

    // Resaltar el elemento encontrado
    resaltarElemento(destino);

    mostrarMensajeBuscador("✅ Resultado encontrado: " + encontrado.texto, "ok");
    input.value = "";
}

// Resaltar elemento temporalmente
function resaltarElemento(el) {
    el.style.outline = "3px solid #00d2ff";
    el.style.outlineOffset = "4px";
    el.style.transition = "outline 0.3s";
    setTimeout(function() {
        el.style.outline = "";
        el.style.outlineOffset = "";
    }, 2500);
}

// Mostrar mensaje debajo del buscador
function mostrarMensajeBuscador(texto, tipo) {
    var existente = document.getElementById("msg-buscador");
    if (existente) existente.remove();

    var msg = document.createElement("p");
    msg.id = "msg-buscador";
    msg.textContent = texto;
    msg.style.fontSize = "0.78rem";
    msg.style.marginTop = "8px";
    msg.style.fontWeight = "600";
    msg.style.color = tipo === "ok" ? "#0b8a4a" : "#c0392b";

    var buscador = document.querySelector(".buscador");
    buscador.appendChild(msg);

    setTimeout(function() {
        if (msg.parentNode) msg.remove();
    }, 3000);
}

// Conectar el botón Buscar
document.addEventListener("DOMContentLoaded", function() {
    var btnBuscar = document.querySelector(".buscador button");
    var inputBuscar = document.querySelector(".buscador input");

    if (btnBuscar) {
        btnBuscar.addEventListener("click", buscar);
    }

    // También buscar al presionar Enter
    if (inputBuscar) {
        inputBuscar.addEventListener("keydown", function(e) {
            if (e.key === "Enter") buscar();
        });
    }
});
