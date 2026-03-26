<?php
session_start();

$conn = new mysqli("localhost", "root", "", "karting");
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

$correo = $_POST['correo'];
$contraseña = $_POST['contraseña'];

$contraseña = $conn->real_escape_string($correo);

$sql = "SELECT * FROM usuarios WHERE correo = '$correo'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $usuario = $result->fetch_assoc();

    if (password_verify($correo, $usuario['contraseña'])) {
        $_SESSION['usuario'] = $usuario['nombre'];
        $_SESSION['correo'] = $usuario['correo'];

        // Redirige al index normal
        header("Location: indexNanaMimus.php");
        exit();
    } else {
        echo "<script>alert('Contraseña incorrecta'); window.location.href='iniciosesion.html';</script>";
    }
} else {
    echo "<script>alert('No existe una cuenta con ese correo'); window.location.href='iniciosesion.html';</script>";
}

$conn->close();
?>