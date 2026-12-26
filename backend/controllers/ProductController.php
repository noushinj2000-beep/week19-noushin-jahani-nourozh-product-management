<?php

require_once __DIR__ . "/../models/Product.php";

class ProductController
{
    private $productModel;

    public function __construct($pdo)
    {
        $this->productModel = new Product($pdo);
    }

    // دریافت محصولات
    public function index()
    {
        return $this->productModel->getAll();
    }

    // ایجاد محصول
    public function store($data)
    {
        return $this->productModel->create($data);
    }

    // ویرایش محصول
    public function update($data)
    {
        return $this->productModel->update($data);
    }

    // حذف محصول
    public function destroy($id)
    {
        return $this->productModel->delete($id);
    }
}