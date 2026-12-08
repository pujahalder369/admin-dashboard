import { Users, DollarSign, ShoppingCart, Package } from "lucide-react";
import { DashboardCardType } from "../Type/type";

export const dashboardData: DashboardCardType[] = [
  {
    title: "User",
    value: "2,450",
    icon: Users,
  },
  {
    title: "Total Revenue",
    value: "$ 45,250",
    icon: DollarSign,
  },
  {
    title: "Total Orders",
    value: "1,250",
    icon: ShoppingCart,
  },
  {
    title: "Total Products",
    value: "850",
    icon: Package,
  },
];
