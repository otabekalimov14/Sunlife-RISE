import React, { useEffect } from "react";

type ToastProps = {
  message: string;
  onClose: () => void;
  type?: "success" | "info";
};

export const Toast: React.FC<ToastProps> = ({ message, onClose, type = "success" }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast toast-${type}`}>
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Close">
        ×
      </button>
    </div>
  );
};
