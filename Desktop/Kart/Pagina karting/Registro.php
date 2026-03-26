<?php
session_start();
 
// Conexión a la base de datos
$conn = new mysqli("localhost", "root", "", "karting");
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

// Recibir datos del formulario
$nombre = $_POST['nombre'];
$apellido = $_POST['apellido'];
$fecha = $_POST['fecha_nacimiento'];
$usuario = $_POST['usuario']; 
$correo = $_POST['correo'];
$contraseña = $_POST['contraseña'];
$confirmar = $_POST['contraseña_rep'];

// Validar que las contraseñas coincidan
if ($contraseña !== $confirmar) {
    die("Las contraseñas no coinciden. <a href='Registro.html'>Volver</a>");
}

// Encriptar la contraseña
$contraseña_encriptada = password_hash($contraseña, PASSWORD_DEFAULT);

// Insertar datos en la base
$sql = "INSERT INTO usuarios (nombre, apellido, fecha_nacimiento, usuario, correo, contraseña)
        VALUES ('$nombre', '$apellido', '$fecha', '$usuario', '$correo', '$contraseña_encriptada')";

if ($conn->query($sql) === TRUE) {
    $_SESSION['usuario'] = $nombre;
    $_SESSION['correo'] = $correo;
    header("Location: registro_exitoso.html");
    exit();
} else {
    echo "Error al registrar: " . $conn->error;
}

$conn->close();
?>
