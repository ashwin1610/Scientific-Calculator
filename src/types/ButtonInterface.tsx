export interface ButtonProps {
  label: string;
  value?: string;
  onClick: (label: string) => void;
  isActive?: boolean;
  buttonType?: "numeric" | "operator" | "equal";
}
