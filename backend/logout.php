<?php

session_set_cookie_params([
    "lifetime" => 0,
    "path" => "/",
    "secure" => false,
    "httponly" => true,
    "samesite" => "Lax"
]);

session_start();

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "error" => "Method not allowed"
    ]);

    exit;
}

// پاک کردن اطلاعات Session
$_SESSION = [];

// حذف کوکی Session
if (ini_get("session.use_cookies")) {
    $params = session_get_cookie_params();

   setcookie(session_name(), "", [
    "expires" => time() - 42000,
    "path" => $params["path"],
    "domain" => $params["domain"],
    "secure" => $params["secure"],
    "httponly" => $params["httponly"],
    "samesite" => "Lax"
]);
}

// نابود کردن Session
session_destroy();

echo json_encode([
    "message" => "با موفقیت از حساب خارج شدید."
], JSON_UNESCAPED_UNICODE);