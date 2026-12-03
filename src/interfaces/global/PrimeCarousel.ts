export interface IBasePrimeCarouselProps {
  value: unknown[];
  numVisible?: number;
  numScroll?: number;
  circular?: boolean;
  showNavigators?: boolean;
  showIndicators?: boolean;
  autoplayInterval?: number;
  orientation?: "horizontal" | "vertical";
}
