export interface IPrimeTab {
  label: string;
  value: string;
}

export interface IBasePrimeTabMenuProps {
  tabs: IPrimeTab[];
  modelValue: string;
}

export interface IBasePrimeTabMenuEmits {
  "update:modelValue": [value: string];
}
