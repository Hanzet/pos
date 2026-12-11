export interface IPosStepProps {
  label: string;
  index: number;
  status: "complete" | "current" | "upcoming";
  disabled?: boolean;
}
