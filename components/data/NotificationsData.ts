import { NotificationItem } from "../Type/type";
import {
  ShoppingCart,
  UserPlus,
  MessageSquare,
  AlertTriangle,
  Settings,
} from "lucide-react";

export const initialNotifications: NotificationItem[] = [
  {
    id: "1",
    title: "New Order Received",
    message: "A new order #ORD-1025 has been placed successfully.",
    type: "order",
    date: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    id: "2",
    title: "New User Registered",
    message: "John Doe has created a new account.",
    type: "user",
    date: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    id: "3",
    title: "New Message Received",
    message: "You have received a new message from Sarah.",
    type: "message",
    date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    id: "4",
    title: "Low Stock Alert",
    message: "Product Wireless Headphones is running low on stock.",
    type: "alert",
    date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    read: true,
  },
  {
    id: "5",
    title: "System Update",
    message: "Your dashboard system has been updated successfully.",
    type: "system",
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: true,
  },
  {
    id: "6",
    title: "New Order Received",
    message: "A new order #ORD-1024 has been placed successfully.",
    type: "order",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
  },
];

export const notificationStyles = {
  order: {
    icon: ShoppingCart,
    color: "bg-blue-100 text-blue-600",
    label: "Order",
  },
  user: {
    icon: UserPlus,
    color: "bg-green-100 text-green-600",
    label: "User",
  },
  message: {
    icon: MessageSquare,
    color: "bg-purple-100 text-purple-600",
    label: "Message",
  },
  alert: {
    icon: AlertTriangle,
    color: "bg-orange-100 text-orange-600",
    label: "Alert",
  },
  system: {
    icon: Settings,
    color: "bg-slate-100 text-slate-600",
    label: "System",
  },
};