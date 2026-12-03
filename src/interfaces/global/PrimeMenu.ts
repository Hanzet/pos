export interface IPrimeMenuItem {
  label: string;
  icon?: string;
  command?: () => void;
}

export interface IBasePrimeMenuProps {
  model: IPrimeMenuItem[];
  popup?: boolean;
}
