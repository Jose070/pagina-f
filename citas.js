// ========================
// BIODENT - citas.js
// Gestión de citas conectada a la base de datos (phpMyAdmin/MySQL)
// ========================

// Referencias a los elementos del formulario
let btnReservar = document.getElementById("btn-reservar");
let btnLimpiar  = document.getElementById("btn-limpiar");
let btnVerCitas = document.getElementById("btn-ver-citas");

// ========================
// FUNCIÓN: Validar campos (igual que antes, validación en el navegador)
// ========================
function validarFormulario() {
    let nombre   = document.getElementById("nombre").value.trim();
    let dni      = document.getElementById("dni").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let servicio = document.getElementById("servicio").value;
    let fecha    = document.getElementById("fecha").value;
    let hora     = document.getElementById("hora").value;

    if (nombre === "") {
        mostrarError("Por favor ingresa tu nombre completo.");
        return false;
    }
    if (dni === "" || dni.length !== 8 || isNaN(dni)) {
        mostrarError("El DNI debe tener exactamente 8 dígitos numéricos.");
        return false;
    }
    if (telefono === "") {
        mostrarError("Por favor ingresa tu número de teléfono.");
        return false;
    }
    if (servicio === "") {
        mostrarError("Por favor selecciona un servicio.");
        return false;
    }
    if (fecha === "") {
        mostrarError("Por favor selecciona una fecha.");
        return false;
    }
    if (hora === "") {
        mostrarError("Por favor selecciona un horario.");
        return false;
    }

    // Verificar que la fecha no sea en el pasado
    let hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    let fechaElegida = new Date(fecha + "T00:00:00");
    if (fechaElegida < hoy) {
        mostrarError("La fecha seleccionada ya pasó. Por favor elige una fecha futura.");
        return false;
    }

    return true;
}

// ========================
// FUNCIÓN: Registrar cita (ahora guarda en la base de datos vía PHP)
// ========================
async function registrarCita() {
    if (!validarFormulario()) return;

    let nombre   = document.getElementById("nombre").value.trim();
    let dni      = document.getElementById("dni").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let email    = document.getElementById("email").value.trim();
    let servicio = document.getElementById("servicio").value;
    let fecha    = document.getElementById("fecha").value;
    let hora     = document.getElementById("hora").value;
    let mensaje  = document.getElementById("mensaje").value.trim();

    // Texto legible del servicio (lo que ve el usuario en el <select>)
    let textoServicio = document.getElementById("servicio").selectedOptions[0].text;

    btnReservar.disabled = true;
    btnReservar.textContent = "Guardando...";

    try {
        const respuesta = await fetch("guardar_cita.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, dni, telefono, email, servicio, fecha, hora, mensaje })
        });

        const data = await respuesta.json();

        if (data.exito) {
            // Formatear fecha legible para el mensaje de confirmación
            let partesFecha = fecha.split("-");
            let fechaFormateada = partesFecha[2] + "/" + partesFecha[1] + "/" + partesFecha[0];

            mostrarConfirmacion({
                nombre: nombre,
                servicio: textoServicio,
                fecha: fechaFormateada,
                hora: hora,
                telefono: telefono
            });

            limpiarFormulario();
            actualizarListaCitas();
        } else {
            mostrarError(data.mensaje || "No se pudo registrar la cita.");
        }
    } catch (error) {
        mostrarError("No se pudo conectar con el servidor. Verifica que el sitio esté corriendo en un servidor PHP (por ejemplo XAMPP) y que la base de datos 'biodent' exista.");
    } finally {
        btnReservar.disabled = false;
        btnReservar.textContent = "Reservar Cita";
    }
}

// ========================
// FUNCIÓN: Mostrar confirmación
// ========================
function mostrarConfirmacion(cita) {
    let div = document.getElementById("mensaje-confirmacion");
    let divError = document.getElementById("mensaje-error");

    divError.style.display = "none";

    div.innerHTML =
        "<strong>✅ ¡Cita registrada con éxito!</strong><br>" +
        "Paciente: " + cita.nombre + "<br>" +
        "Servicio: " + cita.servicio + "<br>" +
        "Fecha: " + cita.fecha + " — " + cita.hora + "<br>" +
        "Nos comunicaremos al: " + cita.telefono;

    div.style.display = "block";

    setTimeout(function() {
        div.style.display = "none";
    }, 6000);
}

// ========================
// FUNCIÓN: Mostrar error
// ========================
function mostrarError(texto) {
    let div = document.getElementById("mensaje-error");
    let divConf = document.getElementById("mensaje-confirmacion");

    divConf.style.display = "none";
    div.innerHTML = "⚠️ " + texto;
    div.style.display = "block";

    setTimeout(function() {
        div.style.display = "none";
    }, 4000);
}

// ========================
// FUNCIÓN: Actualizar lista de citas (lee de la base de datos)
// ========================
async function actualizarListaCitas() {
    let contenedor = document.getElementById("lista-citas");

    try {
        const respuesta = await fetch("obtener_citas.php");
        const data = await respuesta.json();

        if (!data.exito || data.citas.length === 0) {
            contenedor.innerHTML = "<p class='sin-citas'>No hay citas registradas aún.</p>";
            return;
        }

        let html = "";
        for (let i = 0; i < data.citas.length; i++) {
            let c = data.citas[i];
            html +=
                "<div class='cita-item'>" +
                "<strong>" + c.nombre + "</strong> " +
                "<span class='btn-eliminar-cita' onclick='eliminarCita(" + c.id + ")' title='Eliminar cita'>🗑</span><br>" +
                "📋 " + c.servicio + "<br>" +
                "📅 " + c.fecha + " — " + c.hora +
                "</div>";
        }

        contenedor.innerHTML = html;
    } catch (error) {
        contenedor.innerHTML = "<p class='sin-citas'>No se pudo cargar la lista de citas.</p>";
    }
}

// ========================
// FUNCIÓN: Eliminar una cita
// ========================
async function eliminarCita(id) {
    if (!confirm("¿Eliminar esta cita?")) return;

    try {
        const respuesta = await fetch("eliminar_cita.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: id })
        });
        const data = await respuesta.json();

        if (data.exito) {
            actualizarListaCitas();
        } else {
            alert(data.mensaje || "No se pudo eliminar la cita.");
        }
    } catch (error) {
        alert("No se pudo conectar con el servidor.");
    }
}

// ========================
// FUNCIÓN: Limpiar formulario
// ========================
function limpiarFormulario() {
    document.getElementById("nombre").value   = "";
    document.getElementById("dni").value      = "";
    document.getElementById("telefono").value = "";
    document.getElementById("email").value    = "";
    document.getElementById("servicio").value = "";
    document.getElementById("fecha").value    = "";
    document.getElementById("hora").value     = "";
    document.getElementById("mensaje").value  = "";
}

// ========================
// FUNCIÓN: Ver todas las citas (alerta resumen, ahora desde la BD)
// ========================
async function verTodasLasCitas() {
    try {
        const respuesta = await fetch("obtener_citas.php");
        const data = await respuesta.json();

        if (!data.exito || data.citas.length === 0) {
            alert("No hay citas registradas aún.");
            return;
        }

        let resumen = "=== CITAS REGISTRADAS ===\n\n";
        for (let i = 0; i < data.citas.length; i++) {
            let c = data.citas[i];
            resumen += (i + 1) + ". " + c.nombre +
                       "\n   Servicio: " + c.servicio +
                       "\n   Fecha: " + c.fecha + " — " + c.hora +
                       "\n   Tel: " + c.telefono + "\n\n";
        }

        alert(resumen);
    } catch (error) {
        alert("No se pudo conectar con el servidor.");
    }
}

// ========================
// EVENTOS
// ========================
btnReservar.addEventListener("click", registrarCita);
btnLimpiar.addEventListener("click", limpiarFormulario);
btnVerCitas.addEventListener("click", verTodasLasCitas);

// Validar DNI en tiempo real (solo números)
document.getElementById("dni").addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9]/g, "");
});

// Validar teléfono en tiempo real
document.getElementById("telefono").addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9 ]/g, "");
});

// Establecer fecha mínima como hoy
let hoy = new Date();
let dd   = String(hoy.getDate()).padStart(2, "0");
let mm   = String(hoy.getMonth() + 1).padStart(2, "0");
let yyyy = hoy.getFullYear();
document.getElementById("fecha").setAttribute("min", yyyy + "-" + mm + "-" + dd);

// Cargar la lista de citas guardadas al abrir la página
document.addEventListener("DOMContentLoaded", actualizarListaCitas);
