<?php

class Product
{
    private $pdo;

    public function __construct($pdo)
    {
        $this->pdo = $pdo;
    }

    // دریافت همه محصولات
    public function getAll()
    {
        $stmt = $this->pdo->query(
            "SELECT * FROM products ORDER BY id DESC"
        );

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // ثبت محصول جدید
    public function create($data)
    {
        $stmt = $this->pdo->prepare(
            "INSERT INTO products (name, price, stock)
             VALUES (:name, :price, :stock)"
        );

        $stmt->execute([
            "name" => $data["name"],
            "price" => $data["price"],
            "stock" => $data["stock"]
        ]);

        return $this->pdo->lastInsertId();
    }

    // ویرایش محصول
    public function update($data)
    {
        $stmt = $this->pdo->prepare(
            "UPDATE products
             SET name = :name,
                 price = :price,
                 stock = :stock
             WHERE id = :id"
        );

        return $stmt->execute([
            "id" => $data["id"],
            "name" => $data["name"],
            "price" => $data["price"],
            "stock" => $data["stock"]
        ]);
    }

    // حذف محصول
    public function delete($id)
    {
        $stmt = $this->pdo->prepare(
            "DELETE FROM products WHERE id = :id"
        );

        return $stmt->execute([
            "id" => $id
        ]);
    }
}