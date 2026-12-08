"use client";
import { ArrowLeftCircle } from "lucide-react";
import Link from "next/link";

interface BackButtonProps {
  text: string;
  link: string;
}
const BackButton = ({ text, link }: BackButtonProps) => {  return (
    <div>
      <Link
        href={link}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition duration-300 font-bold"
      >
        <ArrowLeftCircle size={18} /> {text}
      </Link>
    </div>
  );
};

export default BackButton;
