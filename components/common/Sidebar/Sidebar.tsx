"use client";
import Link from "next/link";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../../ui/command";
import {
  CircleDollarSign,
  FileText,
  Folders,
  LayoutDashboard,
  Settings,
  ShoppingBag,
  User,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 bg-gray-200 overflow-y-auto">
      <Command className="h-full w-full rounded-none border-0 bg-transparent p-4 shadow-none">
        <CommandInput placeholder="Search..." />
        <CommandList className="mt-4">
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandItem className="hover:bg-white transition duration-300">
            <Link href="/" className="flex items-center gap-2 w-full">
              <LayoutDashboard />
              <span>Dashboard</span>
            </Link>
          </CommandItem>
          <CommandItem className="hover:bg-white transition duration-300">
            <Link href="/posts" className="flex items-center gap-2 w-full">
              <FileText />
              <span>Posts</span>
            </Link>
          </CommandItem>
          <CommandItem className="hover:bg-white transition duration-300">
            <Link href="/categories" className="flex items-center gap-2 w-full">
              <Folders />
              <span>Categories</span>
            </Link>
          </CommandItem>
          <CommandSeparator className="bg-white mt-2" />
          <CommandGroup heading="Settings">
            <CommandItem className="hover:bg-white transition duration-300">
              <User />
              <span>Profile</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem className="hover:bg-white transition duration-300">
              <CircleDollarSign />
              <span>Billing</span>
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem className="hover:bg-white transition duration-300">
              <Settings />
              <span>Settings</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </aside>
  );
}
