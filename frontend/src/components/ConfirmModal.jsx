function ConfirmModal({ product, onClose, onConfirm }) {
  return (
    <div className="modal-overlay">
      <div className="modal confirm-modal">

        <h2>تأیید حذف محصول</h2>

        <p>
          آیا از حذف محصول
          <strong> {product.name} </strong>
          اطمینان دارید؟
        </p>

        <div className="modal-actions">
          <button onClick={onConfirm}>
            بله، حذف شود
          </button>

          <button onClick={onClose}>
            انصراف
          </button>
        </div>

      </div>
    </div>
  );
}

export default ConfirmModal;