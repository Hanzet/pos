export interface IPosStep {
  label: string;
  command?: () => void;
}

export interface IPosStepsProps {
  model: IPosStep[];
  activeStep?: number;
  readonly?: boolean;
}
