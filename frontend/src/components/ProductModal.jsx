import { useState } from "react";
import "./ProductModal.css";
function ProductModal({ onClose, onSave, initialData = null }) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    stock: initialData?.stock ?? "",
    price: initialData?.price ?? "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      formData.price === "" ||
      formData.stock === ""
    ) {
      alert("لطفاً تمام فیلدها را تکمیل کنید.");
      return;
    }

    if (Number(formData.price) <= 0 || Number(formData.stock) < 0) {
      alert("قیمت باید مثبت و موجودی نمی‌تواند منفی باشد.");
      return;
    }

    onSave({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
    });

    onClose();
  }

  return (
    <div className="product-modal-overlay">
      <div className="product-modal">
        <h2 className="product-modal-title">
          {initialData ? "ویرایش محصول" : "ایجاد محصول جدید"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="product-modal-field">
            <label>نام کالا</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="نام کالا"
            />
          </div>

          <div className="product-modal-field">
            <label>تعداد موجودی</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="تعداد"
            />
          </div>

          <div className="product-modal-field">
            <label>قیمت</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="قیمت"
            />
          </div>

          <div className="product-modal-actions">
            <button type="submit" className="product-modal-create">
              {initialData ? "ویرایش" : "ایجاد"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="product-modal-cancel"
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductModal;