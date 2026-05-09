export default function Overlay({ open, onClose, children, centered = false, className = '' }) {
  if (!open) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose?.();
  };

  return (
    <div
      className={`overlay ${centered ? 'overlay-c' : ''} ${className} open`}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      {children}
    </div>
  );
}
