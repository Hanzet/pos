export interface IPrimeStep {
  label: string;
  command?: () => void;
}

export interface IBasePrimeStepsProps {
  model: IPrimeStep[];
  activeStep?: number;
  readonly?: boolean;
}
