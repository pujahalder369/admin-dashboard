"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { postData } from "@/components/data/PostData";
import type { PostType } from "@/components/Type/type";
import BackButton from "@/components/common/BackButton/BackButton";
import { toast } from "sonner";

const PostEditPage = () => {
  const params = useParams();
  const router = useRouter();
  const postId = Number(params.id);
  const [post, setPost] = useState<PostType | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const savedPosts = localStorage.getItem("posts");
    const posts: PostType[] = savedPosts ? JSON.parse(savedPosts) : postData;
    if (!savedPosts) {
      localStorage.setItem("posts", JSON.stringify(postData));
    }
    const selectedPost = posts.find((item) => item.id === postId);
    if (selectedPost) {
      setPost(selectedPost);
    }
    setLoading(false);
  }, [postId]);
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setPost((prev) => (prev ? { ...prev, [name]: value } : null));
  };
  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!post) return;
    const savedPosts = localStorage.getItem("posts");
    const posts: PostType[] = savedPosts ? JSON.parse(savedPosts) : postData;
    const updatedPosts = posts.map((item) =>
      item.id === postId ? { ...item, ...post } : item,
    );
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    toast.success("Post updated successfully!", {
      duration: 3000,
    });
    router.push("/posts");
  };
  if (loading) {
    return <p className="p-6">Loading post...</p>;
  }
  if (!post) {
    return (
      <div className="space-y-5">
        <BackButton link="/posts" text="Back To Posts" />
        <p className="text-red-500 font-semibold">Post not found!</p>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <BackButton link="/posts" text="Back To Posts" />
      <div>
        <h2 className="text-2xl font-bold">Edit Post</h2>
        <p className="text-sm text-gray-500">
          Update your post information here.
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="w-full space-y-5 bg-white p-6 shadow-sm border-2 border-gray-200 rounded-xl"
      >
        <div className="space-y-2">
          <label className="font-medium">Post Title</label>
          <input
            type="text"
            name="title"
            value={post.title}
            onChange={handleChange}
            required
            className="w-full rounded-md px-4 py-2 outline-none focus:border-blue-500 border-2 border-gray-300"
          />
        </div>
        <div className="space-y-2">
          <label className="font-medium">Post Description</label>
          <textarea
            name="body"
            value={post.body}
            onChange={handleChange}
            required
            rows={5}
            className="w-full resize-none rounded-md border-2 border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          />
        </div>
        <div className="space-y-2">
          <label className="font-medium">Author</label>
          <input
            type="text"
            name="author"
            value={post.author}
            onChange={handleChange}
            required
            className="w-full rounded-md px-4 py-2 outline-none focus:border-blue-500 border-2 border-gray-300"
          />
        </div>
        <div className="space-y-2">
          <label className="font-medium">Publish Date</label>
          <input
            type="date"
            name="date"
            value={post.date}
            onChange={handleChange}
            required
            className="w-full rounded-md px-4 py-2 outline-none focus:border-blue-500 border-2 border-gray-300"
          />
        </div>
        <div className="w-full text-right">
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-6 py-2 font-medium text-white transition hover:bg-blue-700 "
          >
            Update Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostEditPage;
