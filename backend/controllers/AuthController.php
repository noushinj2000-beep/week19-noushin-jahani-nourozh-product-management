<?php

require_once __DIR__ . "/../models/User.php";

class AuthController
{
    private $userModel;

    public function __construct($pdo)
    {
        $this->userModel = new User($pdo);
    }

    // ثبت‌نام
    public function register($data)
    {
        $username = trim($data["username"] ?? "");
        $password = $data["password"] ?? "";

        if ($username === "" || strlen($password) < 8) {
            http_response_code(400);

            return [
                "error" => "نام کاربری الزامی است و رمز عبور باید حداقل ۸ کاراکتر باشد."
            ];
        }

        $existingUser = $this->userModel->findByUsername($username);

        if ($existingUser) {
            http_response_code(409);

            return [
                "error" => "این نام کاربری قبلاً ثبت شده است."
            ];
        }

        $hashedPassword = password_hash(
            $password,
            PASSWORD_DEFAULT
        );

        $this->userModel->create(
            $username,
            $hashedPassword
        );

        return [
            "message" => "ثبت‌نام با موفقیت انجام شد."
        ];
    }

    // ورود
    public function login($data)
    {
        $username = trim($data["username"] ?? "");
        $password = $data["password"] ?? "";

        if ($username === "" || $password === "") {
            http_response_code(400);

            return [
                "error" => "نام کاربری و رمز عبور الزامی هستند."
            ];
        }

        $user = $this->userModel->findByUsername($username);

        if (
            !$user ||
            !password_verify($password, $user["password"])
        ) {
            http_response_code(401);

            return [
                "error" => "نام کاربری یا رمز عبور اشتباه است."
            ];
        }

        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        session_regenerate_id(true);

        $_SESSION["user_id"] = $user["id"];
        $_SESSION["username"] = $user["username"];

        return [
            "message" => "ورود با موفقیت انجام شد.",
            "user" => [
                "id" => $user["id"],
                "username" => $user["username"]
            ]
        ];
    }
}