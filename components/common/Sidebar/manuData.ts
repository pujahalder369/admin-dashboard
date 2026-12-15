import {
  LayoutDashboard,
  FileText,
  Folders,
  User,
  BarChart3,
  Bell,
  CalendarDays,
} from "lucide-react";

export const menuData = [
  {
    heading: "MAIN MENU",
    items: [
      { title: "Dashboard", href: "/", icon: LayoutDashboard },
      { title: "Analytics", href: "/analytics", icon: BarChart3 },
    ],
  },
  {
    heading: "MANAGEMENT",
    items: [
      { title: "Posts", href: "/posts", icon: FileText },
      { title: "Categories", href: "#", icon: Folders },
      { title: "Calendar", href: "#", icon: CalendarDays },
      { title: "Profile", href: "/profile", icon: User },
    ],
  },
  {
    heading: "COMMUNICATION",
    items: [
      { title: "Notifications", href: "/notifications", icon: Bell },
    ],
  },
];