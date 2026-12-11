"use client";
import DashboardCards from "@/components/dashboard/dashboardCards/DashboardCards";
import GraphChart from "@/components/dashboard/graphChart/GraphChart";
import { dashboardData } from "@/components/data/DashboardData";
import { postData } from "@/components/data/PostData";
import PostsTable from "@/components/pages/posts/PostsTable";
import { PostType } from "@/components/Type/type";
import { useEffect, useState } from "react";

export default function Home() {
  const [posts, setPosts] = useState<PostType[]>([]);
  useEffect(() => {
    const savedPosts = localStorage.getItem("posts");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      localStorage.setItem("posts", JSON.stringify(postData));
      setPosts(postData);
    }
  }, []);

  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard User</h1>
      <DashboardCards data={dashboardData} />
      <GraphChart />
      <PostsTable data={sortedPosts} />
    </div>
  );
}
