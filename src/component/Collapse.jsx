import { useState } from "react";

export default function Collapse({
  title,
  children,
  className = "collapse",
  buttonClassName = "collapse-btn",
  arrowClassName = "collapse-arrow",
  contentClassName = "collapse-content",
  arrow,
  isOpen,
  onToggle,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const controlled = isOpen !== undefined;
  const open = controlled ? isOpen : internalOpen;

  function handleToggle() {
    if (controlled) {
      onToggle();
    } else {
      setInternalOpen((previousOpen) => !previousOpen);
    }
  }

  return (
    <div className={className}>
      <button
        type="button"
        className={buttonClassName}
        onClick={handleToggle}
        aria-expanded={open}
      >
        <span>{title}</span>
        <span
          className={`${arrowClassName} ${open ? "open" : ""}`}
          aria-hidden="true"
        >
          {arrow ?? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 15 12 9 18 15" />
            </svg>
          )}
        </span>
      </button>

      {open && <div className={contentClassName}>{children}</div>}
    </div>
  );
}
