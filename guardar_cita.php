<?php
// ==========================================================
// BIODENT - guardar_cita.php
// Recibe los datos del formulario (JSON) y los guarda en MySQL
// ==========================================================

header("Content-Type: application/json; charset=utf-8");
require_once "conexion.php";

// Leer el cuerpo de la petición (enviado por citas.js con fetch)
$datos = json_decode(file_get_contents("php://input"), true);

if (!$datos) {
    echo json_encode(["exito" => false, "mensaje" => "No se recibieron datos."]);
    exit;
}

// --- Recoger y limpiar campos ---
$nombre   = trim($datos["nombre"]   ?? "");
$dni      = trim($datos["dni"]      ?? "");
$telefono = trim($datos["telefono"] ?? "");
$email    = trim($datos["email"]    ?? "");
$servicio = trim($datos["servicio"] ?? "");
$fecha    = trim($datos["fecha"]    ?? "");
$hora     = trim($datos["hora"]     ?? "");
$mensaje  = trim($datos["mensaje"]  ?? "");

// --- Validación del lado del servidor (además de la del navegador) ---
if ($nombre === "" || $dni === "" || $telefono === "" || $servicio === "" || $fecha === "" || $hora === "") {
    echo json_encode(["exito" => false, "mensaje" => "Faltan campos obligatorios."]);
    exit;
}

if (!preg_match('/^[0-9]{8}$/', $dni)) {
    echo json_encode(["exito" => false, "mensaje" => "El DNI debe tener 8 dígitos numéricos."]);
    exit;
}

// --- Insertar en la base de datos usando sentencias preparadas ---
$sql = "INSERT INTO citas (nombre, dni, telefono, email, servicio, fecha, hora, mensaje)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = $conexion->prepare($sql);

if (!$stmt) {
    echo json_encode(["exito" => false, "mensaje" => "Error al preparar la consulta: " . $conexion->error]);
    exit;
}

$stmt->bind_param("ssssssss", $nombre, $dni, $telefono, $email, $servicio, $fecha, $hora, $mensaje);

if ($stmt->execute()) {
    echo json_encode([
        "exito"   => true,
        "mensaje" => "Cita registrada con éxito.",
        "id"      => $stmt->insert_id
    ]);
} else {
    echo json_encode(["exito" => false, "mensaje" => "Error al guardar la cita: " . $stmt->error]);
}

$stmt->close();
$conexion->close();
?>
