<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);
header('Content-Type: application/json');

function obtenerJWTokens($usuario, $password) {
    // URL de tu WordPress headless y credenciales de acceso
    $url = 'https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/jwt-auth/v1/token';
    $data = json_encode(array('username' => $usuario, 'password' => $password));

    // Inicializamos la conexión
    $ch = curl_init($url);

    // Añadimos opciones de conexión
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
    curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type: application/json'));

    // Ejecutamos la solicitud
    $result = curl_exec($ch);
    if (curl_errno($ch)) {
        $error = curl_error($ch);
        curl_close($ch);
        die(json_encode(array('error' => $error)));
    }

    curl_close($ch);

    // Decodificamos la respuesta
    $response = json_decode($result, true);

    return isset($response['token']) ? $response['token'] : null;
}

// Datos de autenticación
$user = 'sayrinix';
$pass = 'tm^C!sGc8k*B#Q4svPNmOgo^';

// Obtener el token
$token = obtenerJWTokens($user, $pass);

// Enviar el token como respuesta JSON
echo json_encode(array('token' => $token));


