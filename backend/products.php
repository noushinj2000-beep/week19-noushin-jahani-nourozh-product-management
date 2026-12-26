<?php

require_once "config/database.php";
require_once "controllers/ProductController.php";

// تنظیمات Session
session_set_cookie_params([
    "lifetime" => 0,
    "path" => "/",
    "secure" => false,
    "httponly" => true,
    "samesite" => "Lax"
]);

session_start();

// تنظیمات JSON و CORS
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// درخواست Preflight
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// بررسی ورود کاربر
if (!isset($_SESSION["user_id"])) {

    http_response_code(401);

    echo json_encode([
        "error" => "برای دسترسی به محصولات ابتدا وارد شوید."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

try {

    $controller = new ProductController($pdo);

    $method = $_SERVER["REQUEST_METHOD"];

    // دریافت محصولات
    if ($method === "GET") {

        $result = $controller->index();

        echo json_encode(
            $result,
            JSON_UNESCAPED_UNICODE
        );
    }

    // ثبت محصول
    elseif ($method === "POST") {

        $data = json_decode(
            file_get_contents("php://input"),
            true
        );

        $name = trim($data["name"] ?? "");
        $price = $data["price"] ?? 0;
        $stock = $data["stock"] ?? 0;

        if (
            $name === "" ||
            !is_numeric($price) ||
            !is_numeric($stock) ||
            $price <= 0 ||
            $stock < 0 ||
            floor((float)$stock) != (float)$stock
        ) {
            http_response_code(400);

            echo json_encode([
                "error" => "اطلاعات محصول معتبر نیست."
            ], JSON_UNESCAPED_UNICODE);

            exit;
        }

        $id = $controller->store([
            "name" => $name,
            "price" => $price,
            "stock" => $stock
        ]);

        echo json_encode([
            "message" => "محصول با موفقیت ثبت شد.",
            "id" => $id
        ], JSON_UNESCAPED_UNICODE);
    }

    // ویرایش محصول
    elseif ($method === "PUT") {

        $data = json_decode(
            file_get_contents("php://input"),
            true
        );

        $id = $data["id"] ?? 0;
        $name = trim($data["name"] ?? "");
        $price = $data["price"] ?? 0;
        $stock = $data["stock"] ?? 0;

        if (
            !is_numeric($id) ||
            $id <= 0 ||
            $name === "" ||
            !is_numeric($price) ||
            $price <= 0 ||
            !is_numeric($stock) ||
            $stock < 0 ||
            floor((float)$stock) != (float)$stock
        ) {
            http_response_code(400);

            echo json_encode([
                "error" => "اطلاعات محصول معتبر نیست."
            ], JSON_UNESCAPED_UNICODE);

            exit;
        }

        $controller->update([
            "id" => $id,
            "name" => $name,
            "price" => $price,
            "stock" => $stock
        ]);

        echo json_encode([
            "message" => "محصول با موفقیت ویرایش شد."
        ], JSON_UNESCAPED_UNICODE);
    }

    // حذف محصول
    elseif ($method === "DELETE") {

        $data = json_decode(
            file_get_contents("php://input"),
            true
        );

        $id = $data["id"] ?? 0;

        if (!is_numeric($id) || $id <= 0) {

            http_response_code(400);

            echo json_encode([
                "error" => "شناسه محصول معتبر نیست."
            ], JSON_UNESCAPED_UNICODE);

            exit;
        }

        $controller->destroy($id);

        echo json_encode([
            "message" => "محصول با موفقیت حذف شد."
        ], JSON_UNESCAPED_UNICODE);
    }

    else {

        http_response_code(405);

        echo json_encode([
            "error" => "متد درخواست پشتیبانی نمی‌شود."
        ], JSON_UNESCAPED_UNICODE);
    }

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "error" => "خطا در ارتباط با دیتابیس."
    ], JSON_UNESCAPED_UNICODE);
}
