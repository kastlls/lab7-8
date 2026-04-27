export default function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Ви впевнені?</h3>
        <p>Цю дію неможливо скасувати.</p>
        <div className="modal-actions">
          <button className="btn danger" onClick={onConfirm}>Видалити</button>
          <button className="btn outline" onClick={onCancel}>Скасувати</button>
        </div>
      </div>
    </div>
  );
}