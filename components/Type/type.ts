import type { LucideIcon } from "lucide-react";

export type DashboardCardType = {
  title: string;
  value: string;
  icon: LucideIcon;
};

export type DashboardCardsProps = {
  data: DashboardCardType[];
};

export type CommentType = {
  id: number;
  text: string;
  username: string;
}

export type PostType = {
  id: number;
  title: string;
  body: string;
  author: string;
  date: string;
  comments: CommentType[];
}

export type PostTypeProps = {
  data: PostType[];
};

export type ChartType = {
  name: string;
  UV: number;
  PV: number;
  Amount: number;
}