<?php

class User
{
    private $pdo;

    public function __construct($pdo)
    {
        $this->pdo = $pdo;
    }

    // پیدا کردن کاربر بر اساس نام کاربری
    public function findByUsername($username)
    {
        $stmt = $this->pdo->prepare(
            "SELECT id, username, password
             FROM users
             WHERE username = :username"
        );

        $stmt->execute([
            "username" => $username
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // ایجاد کاربر جدید
    public function create($username, $hashedPassword)
    {
        $stmt = $this->pdo->prepare(
            "INSERT INTO users (username, password)
             VALUES (:username, :password)"
        );

        return $stmt->execute([
            "username" => $username,
            "password" => $hashedPassword
        ]);
    }
}