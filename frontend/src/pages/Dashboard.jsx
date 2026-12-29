import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  checkAuth,
  logoutUser,
} from "../services/api";

import ProductModal from "../components/ProductModal";
import ConfirmModal from "../components/ConfirmModal";

function Dashboard() {
  const navigate = useNavigate();



  const [productList, setProductList] = useState([]);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  async function handleLogout() {
  try {
    await logoutUser();

    sessionStorage.removeItem("user");

    navigate("/login", { replace: true });

  } catch (error) {
    alert(error.message);
  }
}

  // بررسی اعتبار ورود و دریافت محصولات
  useEffect(() => {
   async function initializeDashboard() {
  try {
    await checkAuth();
  } catch (error) {
    sessionStorage.removeItem("user");
    navigate("/login", { replace: true });
    return;
  }

  try {
    const data = await getProducts();
    setProductList(data);
  } catch (error) {
    alert("دریافت محصولات با خطا مواجه شد: " + error.message);
  } finally {
    setIsCheckingAuth(false);
  }
}

    initializeDashboard();
  }, [navigate]);

  async function handleAddProduct(newProduct) {
    try {
      const data = await createProduct(newProduct);

      const product = {
        ...newProduct,
        id: Number(data.id),
      };

      setProductList((currentProducts) => [
        product,
        ...currentProducts,
      ]);

      setIsModalOpen(false);
      alert("محصول با موفقیت ثبت شد.");

    } catch (error) {
      alert(error.message);
    }
  }

  async function handleEditProduct(updatedProduct) {
    try {
      await updateProduct({
        ...updatedProduct,
        id: editingProduct.id,
      });

      setProductList((currentProducts) =>
        currentProducts.map((product) =>
          product.id === editingProduct.id
            ? { ...product, ...updatedProduct }
            : product
        )
      );

      setEditingProduct(null);
      alert("محصول با موفقیت ویرایش شد.");

    } catch (error) {
      alert(error.message);
    }
  }

  async function handleDeleteProduct() {
    try {
      await deleteProduct(deletingProduct.id);

      setProductList((currentProducts) =>
        currentProducts.filter(
          (product) =>
            Number(product.id) !== Number(deletingProduct.id)
        )
      );

      setDeletingProduct(null);
      alert("محصول با موفقیت حذف شد.");

    } catch (error) {
      alert(error.message);
    }
  }

  // تا زمان بررسی Session چیزی نمایش نده
  if (isCheckingAuth) {
    return <p>در حال بررسی ورود...</p>;
  }

  return (
    <div className="dashboard">

     <header className="dashboard-header">
  <h1>مدیریت محصولات نوروژ</h1>

  <div>
    <button onClick={() => setIsModalOpen(true)}>
      + افزودن محصول جدید
    </button>

    <button onClick={handleLogout}>
      خروج از حساب
    </button>
  </div>
</header>

      <section className="products-section">

  <h2>لیست محصولات</h2>

  <div className="table-wrap">
    <table className="products-table">
      <thead>
        <tr>
          <th>نام کالا</th>
          <th>موجودی</th>
          <th>قیمت</th>
          <th>شناسه کالا</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {productList.map((product) => (
          <tr key={product.id}>
            <td>{product.name}</td>

            <td>
              {Number(product.stock).toLocaleString("fa-IR")}
            </td>

            <td>
              {Number(product.price).toLocaleString("fa-IR")} تومان
            </td>

            <td className="product-id">
              {product.id}
            </td>

            <td className="actions">
              <button
                className="action-btn edit"
                title="ویرایش"
                onClick={() => setEditingProduct(product)}
              >
                ✏️
              </button>

              <button
                className="action-btn delete"
                title="حذف"
                onClick={() => setDeletingProduct(product)}
              >
                🗑️
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

</section>

      {isModalOpen && (
        <ProductModal
          onClose={() => setIsModalOpen(false)}
          onSave={handleAddProduct}
        />
      )}

      {editingProduct && (
        <ProductModal
          initialData={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleEditProduct}
        />
      )}

      {deletingProduct && (
        <ConfirmModal
          product={deletingProduct}
          onClose={() => setDeletingProduct(null)}
          onConfirm={handleDeleteProduct}
        />
      )}

    </div>
  );
}

export default Dashboard;