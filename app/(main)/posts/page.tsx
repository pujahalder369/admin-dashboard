"use client";

import BackButton from "@/components/common/BackButton/BackButton";
import { postData } from "@/components/data/PostData";
import PostPagination from "@/components/pages/posts/PostPagination";
import PostsTable from "@/components/pages/posts/PostsTable";
import { PostType } from "@/components/Type/type";
import { useEffect, useState } from "react";

const PostsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [posts, setPosts] = useState<PostType[]>([]);
  const postsPerPage = 8;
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
  const totalPages = Math.ceil(sortedPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = sortedPosts.slice(startIndex, endIndex);
  return (
    <div>
      <BackButton link={"/"} text="Go Back" />
      <PostsTable data={currentPosts} />
      <PostPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default PostsPage;
