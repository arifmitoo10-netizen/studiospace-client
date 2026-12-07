"use client";

// Custom confirmation modal (replaces window.confirm / alert)
export default function ConfirmModal({ open, title, message, confirmText = "Confirm", loading, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="modal modal-open" role="dialog" aria-modal="true">
      <div className="modal-box">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="py-4 opacity-80">{message}</p>
        <div className="modal-action">
          <button className="btn rounded-full" onClick={onCancel} disabled={loading}>
            Keep it
          </button>
          <button className="btn btn-error rounded-full" onClick={onConfirm} disabled={loading}>
            {loading ? <span className="loading loading-spinner loading-sm" /> : confirmText}
          </button>
        </div>
      </div>
      <div className="modal-backdrop bg-black/50" onClick={onCancel} />
    </div>
  );
}
