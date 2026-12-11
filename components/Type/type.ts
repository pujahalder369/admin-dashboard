import type { LucideIcon } from "lucide-react";

// Card type ===============
export type DashboardCardType = {
  title: string;
  value: string;
  icon: LucideIcon;
};

export type DashboardCardsProps = {
  data: DashboardCardType[];
};

// Post type ===============
export interface PostType {
  id: number;
  title: string;
  body: string;
  author: string;
  date: string;
  comments: {
    id: number;
    text: string;
    username: string;
  }[];
}

export type PostTypeProps = {
  data: PostType[];
};

// Chart type ===============
export type ChartType = {
  name: string;
  UV: number;
  PV: number;
  Amount: number;
}

// Notification type ===============
export type NotificationType = "order" | "user" | "message" | "alert" | "system";

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  date: string;
  read: boolean;
};

export type FilterType = "all" | "unread" | "read";
