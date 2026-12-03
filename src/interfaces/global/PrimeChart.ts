export interface IBasePrimeChartProps {
  type: "bar" | "line" | "pie" | "doughnut" | "polarArea" | "radar";
  data: Record<string, unknown>;
  options?: Record<string, unknown>;
  width?: number;
  height?: number;
}
