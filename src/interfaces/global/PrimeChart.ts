export interface IBasePrimeChartProps {
  type: "bar" | "line" | "pie" | "doughnut" | "polarArea" | "radar";
  data: Record<string, unknown>;
  options?: Record<string, unknown>;
  width?: string;
  height?: string;
}
