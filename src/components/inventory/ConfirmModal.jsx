export default function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.5)"
    }}>
      <div style={{
        background: "#fff",
        padding: 20,
        margin: "100px auto",
        width: 300
      }}>
        <p>Are you sure?</p>

        <button onClick={onConfirm}>Yes</button>
        <button onClick={onCancel}>No</button>
      </div>
    </div>
  );
}