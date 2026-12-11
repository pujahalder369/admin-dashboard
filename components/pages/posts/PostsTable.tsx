"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";
import { PostTypeProps } from "../../Type/type";
import Link from "next/link";

const PostsTable = ({ data }: PostTypeProps) => {
  return (
    <div className="space-y-5 my-6">
      <div>
        <h3 className="text-2xl font-bold">Latest Posts</h3>
        <p className="text-sm text-muted-foreground">
          Manage all your posts here.
        </p>
      </div>
      <div className="rounded-md border border-gray-200">
        <Table className="rounded-md">
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="hidden md:table-cell">Author</TableHead>
              <TableHead className="text-right hidden md:table-cell">
                Date
              </TableHead>
              <TableHead className="hidden md:table-cell">View</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.map((post) => (
              <TableRow key={post?.id} className="hover:bg-gray-50">
                <TableCell className="font-semibold">{post?.title}</TableCell>
                <TableCell className="hidden md:table-cell whitespace-pre-wrap">{post?.body}</TableCell>
                <TableCell className="hidden md:table-cell">
                  {post?.author}
                </TableCell>
                <TableCell className="text-right hidden md:table-cell">
                  {post?.date}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <Link href={`/posts/edit/${post?.id}`}>
                    <button className="bg-blue-500 hover:bg-blue-700 text-white rounded py-1.5 px-4 cursor-pointer transition-all duration-300">
                      Edit
                    </button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default PostsTable;
