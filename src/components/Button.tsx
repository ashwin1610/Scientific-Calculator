import React from "react";
import type { ButtonProps } from "../types/ButtonInterface";

const Button: React.FC<ButtonProps> = ({
  label,
  value,
  onClick,
  isActive = false,
  buttonType = "operator",
}) => {
  const token = value ?? label;
  return (
    <button
      className={`calculator-btn ${buttonType} ${isActive ? "active" : ""}`}
      onClick={() => onClick(token)}
      type="button"
    >
      {label}
    </button>
  );
};

export default Button;
