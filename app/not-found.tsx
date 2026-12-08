import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="fixed left-64 right-0 top-16 bottom-14 flex items-center justify-center bg-white/40">
      <div className="w-full max-w-md rounded-xl bg-gray-100
       p-8 text-center shadow-xl">
        <h1 className="text-7xl font-bold text-slate-800">404</h1>

        <h2 className="mt-4 text-2xl font-semibold text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-2 text-gray-500">
          Sorry! The page you are looking for doesn't exist.
        </p>

        <Button className="mt-6 bg-blue-500 text-white pt-3 pb-3.5 px-5 text-[16px]">
          <Link href="/">Back to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}