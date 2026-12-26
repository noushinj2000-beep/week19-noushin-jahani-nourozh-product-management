import { useState } from "react";

function ProductModal({ onClose, onSave, initialData = null }) {
  const [formData, setFormData] = useState({
  name: initialData?.name || "",
  price: initialData?.price ?? "",
  stock: initialData?.stock ?? "",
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

    if (!formData.name.trim() || formData.price === "" || formData.stock === "") {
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
    <div className="modal-overlay">
      <div className="modal">
        <h2>{initialData ? "ویرایش محصول" : "افزودن محصول جدید"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>نام محصول</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="نام محصول"
            />
          </div>

          <div className="form-group">
            <label>قیمت (تومان)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="قیمت محصول"
            />
          </div>

          <div className="form-group">
            <label>موجودی</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="تعداد موجودی"
            />
          </div>

          <div className="modal-actions">
            <button type="submit">ذخیره محصول</button>

            <button type="button" onClick={onClose}>
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductModal;