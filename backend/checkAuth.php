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
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if (!isset($_SESSION["user_id"])) {
    http_response_code(401);

    echo json_encode([
        "error" => "لطفاً ابتدا وارد حساب کاربری شوید."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

echo json_encode([
    "authenticated" => true,
    "user" => [
        "id" => $_SESSION["user_id"],
        "username" => $_SESSION["username"]
    ]
], JSON_UNESCAPED_UNICODE);