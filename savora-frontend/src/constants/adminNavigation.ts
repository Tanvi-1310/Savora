import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  CalendarCheck,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  Users,
  UtensilsCrossed,
} from "lucide-react";

export interface AdminNavItem {
  name: string;
  path: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

export const adminNavItems: AdminNavItem[] = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    title: "Dashboard",
    subtitle: "Overview of your restaurant performance",
    icon: LayoutDashboard,
  },
  {
    name: "Menu",
    path: "/admin/menu",
    title: "Menu Management",
    subtitle: "Manage dishes, categories, and availability",
    icon: UtensilsCrossed,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    title: "Orders",
    subtitle: "Track and manage customer orders",
    icon: ShoppingBag,
  },
  {
    name: "Reservations",
    path: "/admin/reservations",
    title: "Reservations",
    subtitle: "Manage table bookings and seating",
    icon: CalendarCheck,
  },
  {
    name: "Inventory",
    path: "/admin/inventory",
    title: "Inventory",
    subtitle: "Monitor ingredient stock and alerts",
    icon: Package,
  },
  {
    name: "Employees",
    path: "/admin/employees",
    title: "Employees",
    subtitle: "Manage restaurant staff and roles",
    icon: Users,
  },
  {
    name: "Analytics",
    path: "/admin/analytics",
    title: "Analytics",
    subtitle: "Revenue, order trends, and insights",
    icon: BarChart3,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    title: "Settings",
    subtitle: "Configure restaurant preferences",
    icon: Settings,
  },
];
