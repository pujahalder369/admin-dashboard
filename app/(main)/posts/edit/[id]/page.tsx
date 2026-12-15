import { Suspense } from "react";
import PostEdit from "@/components/pages/posts/PostEdit";

export default function PostEditPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6">Loading edit page...</div>
      }
    >
      <PostEdit />
    </Suspense>
  );
}