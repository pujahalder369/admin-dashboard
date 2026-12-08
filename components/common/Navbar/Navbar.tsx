"use client";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { User, Settings, LogOut } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 flex h-16 w-full items-center justify-between bg-slate-800 px-6 text-white shadow-md">
      <Link href="/">
        <h2 className="text-2xl font-bold">Admin Panel</h2>
      </Link>
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">Welcome, Admin</span>
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label="Open profile menu"
          >
            <Avatar className="cursor-pointer border border-white">
              <AvatarImage src="https://github.com/evilrabbit.png" />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </button>

          {isOpen && (
            <div className="absolute right-0 top-10 z-[100] w-56 rounded-md shadow-xl bg-white text-gray-800">
              <div className="px-4 py-2 border-b-2 border-b-gray-300">
                <p className="font-semibold text-xl">My Account</p>
              </div>
              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100 mt-2"
              >
                
                <User size={17} /> Profile
              </Link>
              <Link
                href="/logout"
                onClick={() => {
                  setIsOpen(false);
                  console.log("Logout clicked");
                }}
                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 mb-2"
              >
                <LogOut size={17} />
                Logout
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
