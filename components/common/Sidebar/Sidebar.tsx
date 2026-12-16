"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Command,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandSeparator,
} from "../../ui/command";
import { Settings, HelpCircle, ChevronRight } from "lucide-react";
import { menuData } from "./manuData";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const filteredGroups = menuData
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <aside className="fixed left-0 top-16 z-40 flex h-[calc(100vh-4rem)] w-64 flex-col bg-slate-800 text-white">
      <Command
        shouldFilter={false}
        className="flex-1 overflow-hidden bg-transparent shadow-none"
      >
        <div className="px-3 pt-4">
          <CommandInput
            placeholder="Search menu..."
            value={search}
            onValueChange={setSearch}
            className="placeholder:text-gray-600 text-black"
          />
        </div>
        <CommandList className="max-h-full overflow-y-auto px-3 py-4">
          {filteredGroups.length === 0 && (
            <CommandEmpty>No menu found.</CommandEmpty>
          )}
          {filteredGroups.map((group) => (
            <div key={group.heading}>
              <CommandGroup heading={group.heading}>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  return (
                    <CommandItem
                      key={item.href}
                      value={item.title}
                      className={`mb-1 cursor-pointer rounded-lg p-0 ${
                        isActive
                          ? "bg-blue-600 text-white data-[selected=true]:bg-blue-600 data-[selected=true]:text-white"
                          : "text-gray-600 hover:bg-white/30"
                      }`}
                    >
                      <Link
                        href={item.href}
                        className="flex w-full items-center gap-3 pl-3 py-2.5 text-white"
                      >
                        <Icon size={18} />
                        <span className="text-sm font-medium">
                          {item.title}
                        </span>
                        {isActive && (
                          <ChevronRight size={16} className="ml-auto" />
                        )}
                      </Link>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
              <CommandSeparator className="mt-3" />
            </div>
          ))}
        </CommandList>
      </Command>
      <div className="border-t px-3 py-4">
        <Link
          href="#settings"
          className={`mb-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
            pathname.startsWith("/settings")
              ? "bg-blue-600 text-white"
              : "text-white hover:bg-white/30"
          }`}
        >
          <Settings size={18} />
          Settings
        </Link>
        <Link
          href="#help&support"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white hover:bg-white/30"
        >
          <HelpCircle size={18} />
          Help & Support
        </Link>
      </div>
    </aside>
  );
}
