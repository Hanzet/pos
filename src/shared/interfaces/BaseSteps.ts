export interface IBaseStep {
  label: string;
  command?: () => void;
}

export interface IBaseStepsProps {
  model: IBaseStep[];
  activeStep?: number;
  readonly?: boolean;
}
