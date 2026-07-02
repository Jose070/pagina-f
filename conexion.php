<?php
// ==========================================================
// BIODENT - conexion.php
// Conexión a la base de datos MySQL (phpMyAdmin / XAMPP)
// ==========================================================

// --- Datos de conexión ---
// Si usas XAMPP en local, normalmente son estos valores.
// Cambia $usuario / $password si tu phpMyAdmin tiene otra configuración.
$host      = "127.0.0.1";
$usuario   = "root";
$password  = "";
$basedatos = "biodent";

// Crear conexión
$conexion = new mysqli($host, $usuario, $password, $basedatos);

// Verificar conexión
if ($conexion->connect_error) {
    http_response_code(500);
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode([
        "exito"   => false,
        "mensaje" => "No se pudo conectar a la base de datos: " . $conexion->connect_error
    ]);
    exit;
}

$conexion->set_charset("utf8mb4");
?>
