import "./ConfirmModal.css";
function ConfirmModal({ product, onClose, onConfirm }) {
  return (
    <div className="confirm-modal-overlay">
      <div className="confirm-modal">

        <div className="confirm-modal-icon">
          🗑
        </div>

        <h2>حذف محصول</h2>

        <p>
          آیا از حذف این محصول مطمئنید؟
        </p>

        <strong className="confirm-modal-product">
          {product.name}
        </strong>

        <div className="confirm-modal-actions">
          <button
            onClick={onConfirm}
            className="confirm-modal-delete"
          >
            حذف
          </button>

          <button
            onClick={onClose}
            className="confirm-modal-cancel"
          >
            لغو
          </button>
        </div>

      </div>
    </div>
  );
}

export default ConfirmModal;