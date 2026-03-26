<?php
// Parámetros de conexión a nuestro servidor Wamp
$servidor = "localhost";   // Servidor donde está alojada la base de datos
$usuario = "root";         // Usuario de la base de datos
$password = "";            // Contraseña del usuario
$base_datos = "karting"; // Nombre de la base de datos

// Crear la conexión, $conexion es un objeto de la de la clase msqli
$conexion = new mysqli($servidor, $usuario, $password, $base_datos);

/*
Verificar si la conexión fue exitosa la -> es un operador de acceso al objeto en PHP
sirve para acceder a las propiedades. 
connect_error es una propiedad interna del objeto mysqli
que guarda el mensaje de error si la conexión falló.
* Si la conexión salió bien, esa propiedad está vacía (null o cadena vacía).
* Si falló, contiene el texto del error.
*/
if ($conexion->connect_error) {
    die("Conexión fallida: " . $conexion->connect_error);
}
else{
    echo "conexion exitosa";
}

// Cerrar la conexión (opcional al final del script)
//$conexion->close();

include 'conexion.php';
session_start();

$usuario = $_POST['usuario'];
$clave = $_POST['contraseña'];

/*En PHP, $stmt hace referencia a un objeto de declaración preparada (Prepared Statement) cuando trabajas con bases de datos mediante MySQLi o PDO. Se usa principalmente para ejecutar consultas SQL de manera más segura y eficiente, especialmente cuando se manejan entradas de usuarios, ya que ayuda a prevenir ataques de inyección SQL.*/
// Preparar la consulta
$stmt = $conexion->prepare("SELECT pass FROM registro WHERE user = ?");

// Vincular el parámetro (usuario)
$stmt->bind_param("s", $usuario);

// Ejecutar la consulta
$stmt->execute();

// Va a guardar el resultado de la busqueda en la DB en $password_hash_db
$stmt->bind_result($password_hash_db);

// Obtener el resultado, La función $stmt->fetch() en PHP se utiliza para recuperar el siguiente resultado de una consulta ejecutada con una declaración preparada (Prepared Statement). Después de vincular variables con bind_result(), fetch() asigna los valores de la fila actual del conjunto de resultados a esas variables.


if ($stmt->fetch()) {
    // password_verify() toma la contraseña ingresada y el hash almacenado y verifica si el hash de la contraseña ingresada coincide con el hash almacenado.
    if (password_verify($contraseña, $password_hash_db)) {
        header("Location: logon.php");
        $_SESSION["usuario"] = $usuario;
        exit; // detenemos el script
    } else {
        echo "Contraseña incorrecta";
    }
} else {
    echo "<script type='text/javascript'>alert('Usuario No Encontrado');
        window.location.href =a 'index.php';</script>";
}

// Cerrar la declaración
$stmt->close();
//cerramos la conexion a la base de datos
$conexion->close();






?>