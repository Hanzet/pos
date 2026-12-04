import type { ChartData, ChartOptions } from "chart.js";

export interface IBaseChartProps {
  type: "bar" | "line" | "pie" | "doughnut" | "polarArea" | "radar";
  data: ChartData;
  options?: ChartOptions;
  width?: number;
  height?: number;
}
