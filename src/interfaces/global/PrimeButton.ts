export interface IPrimeButtonProps {
  label?: string;
  icon?: string;
  severity?:
    | "primary"
    | "secondary"
    | "success"
    | "info"
    | "warn"
    | "help"
    | "danger"
    | "contrast";
  variant?: "outlined" | "text" | "link";
  size?: "small" | "large";
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
}
