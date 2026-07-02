<?php
// ==========================================================
// BIODENT - eliminar_cita.php
// Elimina una cita por su id (usado por el botón 🗑 de cada cita)
// ==========================================================

header("Content-Type: application/json; charset=utf-8");
require_once "conexion.php";

$datos = json_decode(file_get_contents("php://input"), true);
$id = intval($datos["id"] ?? 0);

if ($id <= 0) {
    echo json_encode(["exito" => false, "mensaje" => "Id de cita no válido."]);
    exit;
}

$stmt = $conexion->prepare("DELETE FROM citas WHERE id = ?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode(["exito" => true, "mensaje" => "Cita eliminada."]);
} else {
    echo json_encode(["exito" => false, "mensaje" => "Error al eliminar: " . $stmt->error]);
}

$stmt->close();
$conexion->close();
?>
