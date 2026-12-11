import {
  BarChart3Icon,
  LayoutDashboardIcon,
  PackageIcon,
  ReceiptIcon,
  PaletteIcon,
  SettingsIcon,
  ShoppingCartIcon,
  WalletIcon,
} from "@lucide/vue";
import type { IPosNavItem } from "@/shared/interfaces/PosNavItem";

// Solo "Resumen" tiene módulo por ahora; el resto de los botones todavía no tienen acción.
export const NAV_ITEMS: IPosNavItem[] = [
  { label: "Resumen", icon: LayoutDashboardIcon, routeName: "ResumenView" },
  { label: "Punto de venta", icon: ShoppingCartIcon, shortcut: "F2" },
  { label: "Tickets", icon: ReceiptIcon },
  { label: "Inventario", icon: PackageIcon },
  { label: "Turnos y caja", icon: WalletIcon },
  { label: "Reportes", icon: BarChart3Icon },
  { label: "Configuración", icon: SettingsIcon },
  { label: "Temas", icon: PaletteIcon, routeName: "TemasView" },
];
