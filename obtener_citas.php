<?php
// ==========================================================
// BIODENT - obtener_citas.php
// Devuelve todas las citas guardadas (para "Ver todas mis citas"
// y para pintar la lista lateral del panel de información)
// ==========================================================

header("Content-Type: application/json; charset=utf-8");
require_once "conexion.php";

$resultado = $conexion->query("SELECT id, nombre, dni, telefono, email, servicio,
                                       DATE_FORMAT(fecha, '%d/%m/%Y') AS fecha, hora, mensaje
                                FROM citas
                                ORDER BY id DESC");

$citas = [];
if ($resultado) {
    while ($fila = $resultado->fetch_assoc()) {
        $citas[] = $fila;
    }
}

echo json_encode(["exito" => true, "citas" => $citas]);

$conexion->close();
?>
